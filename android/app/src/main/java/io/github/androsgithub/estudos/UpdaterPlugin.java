package io.github.androsgithub.estudos;

import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.webkit.WebView;
import androidx.activity.result.ActivityResult;
import androidx.core.content.FileProvider;
import androidx.core.content.pm.PackageInfoCompat;
import androidx.lifecycle.Lifecycle;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Logger;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * Atualização do app sem loja.
 *
 * O site (o app em si) chega como um .zip: é baixado em segundo plano, conferido pelo sha256 e guardado
 * em files/web/VERSAO. Entra na próxima abertura do app, ou alguns segundos depois de o app ir para
 * segundo plano, se o site disser que não há nada sendo editado (window.canReload).
 *
 * Rede de segurança: a versão nova precisa chamar ready() em até 20 s. Se não chamar (tela branca, erro),
 * o app volta para a anterior e não tenta mais aquela versão. Um APK novo começa sempre do site que veio
 * dentro dele (o Capacitor faz o mesmo com o serverBasePath).
 *
 * Quando a parte nativa muda, installApk baixa o APK novo e abre o instalador do Android.
 */
@CapacitorPlugin(name = "Updater")
public class UpdaterPlugin extends Plugin {

    private static final String PREFS = "Updater";
    private static final long PRAZO_MS = 20_000;
    private static final long TROCA_AO_SAIR_MS = 5_000;

    private final ExecutorService io = Executors.newSingleThreadExecutor();
    private final Handler main = new Handler(Looper.getMainLooper());
    private final Runnable vigia = this::conferirTeste;
    private final Runnable trocaAoSair = this::trocarAoSair;

    // ---------- Partida ----------

    @Override
    public void load() {
        // Roda antes de o Capacitor escolher a pasta do site (Bridge.loadWebView).
        SharedPreferences p = prefs();
        String binario = binario();
        if (!binario.equals(p.getString("binario", ""))) {
            // APK novo: começa do site que veio dentro dele e esquece os pacotes antigos.
            p.edit().clear().putString("binario", binario).commit();
            apagar(base());
            servir("");
            return;
        }
        String emTeste = p.getString("emTeste", "");
        if (!emTeste.isEmpty()) {
            // A versão nova abriu e não confirmou: volta para a anterior.
            Logger.warn("Updater", "versão " + emTeste + " não confirmou; voltando");
            marcarRuim(emTeste);
            p.edit().remove("emTeste").commit();
            servir(p.getString("atual", ""));
            limpar();
            return;
        }
        String proxima = p.getString("proxima", "");
        if (!proxima.isEmpty() && pronta(proxima)) {
            p.edit().remove("proxima").putString("emTeste", proxima).commit();
            servir(proxima);
            main.postDelayed(vigia, PRAZO_MS);
            return;
        }
        servir(p.getString("atual", ""));
    }

    // ---------- Para o site ----------

    @PluginMethod
    public void info(PluginCall call) {
        call.resolve(estado());
    }

    /** A versão que está rodando avisa que abriu direito. */
    @PluginMethod
    public void ready(PluginCall call) {
        String versao = call.getString("versao", "");
        SharedPreferences p = prefs();
        String emTeste = p.getString("emTeste", "");
        if (!emTeste.isEmpty() && emTeste.equals(versao)) {
            main.removeCallbacks(vigia);
            p.edit().remove("emTeste").putString("atual", emTeste).commit();
            io.execute(this::limpar);
        }
        call.resolve(estado());
    }

    @PluginMethod
    public void download(PluginCall call) {
        String url = call.getString("url");
        String sha = call.getString("sha256");
        String versao = call.getString("versao");
        if (url == null || sha == null || versao == null || !versao.matches("[0-9][0-9.]*")) {
            call.reject("Pacote sem url, sha256 ou versão");
            return;
        }
        if (ruins().contains(versao)) {
            call.reject("Esta versão já falhou neste celular");
            return;
        }
        io.execute(() -> {
            File zip = new File(getContext().getCacheDir(), "web.zip");
            File tmp = new File(base(), versao + ".tmp");
            try {
                baixar(url, zip);
                if (!sha.equalsIgnoreCase(sha256(zip))) throw new IOException("o arquivo baixado não confere (sha256)");
                apagar(tmp);
                descompactar(zip, tmp);
                if (!new File(tmp, "index.html").isFile()) throw new IOException("pacote sem index.html");
                File dest = pasta(versao);
                apagar(dest);
                if (!tmp.renameTo(dest)) throw new IOException("não consegui guardar o pacote");
                prefs().edit().putString("proxima", versao).commit();
                limpar();
                call.resolve(estado());
            } catch (Exception e) {
                apagar(tmp);
                call.reject("Não deu para baixar a versão nova: " + e.getMessage());
            } finally {
                //noinspection ResultOfMethodCallIgnored
                zip.delete();
            }
        });
    }

    /** Troca já para a versão baixada, mantendo a tela em que o usuário está. */
    @PluginMethod
    public void apply(PluginCall call) {
        boolean trocou = trocar(call.getString("caminho", "/"));
        JSObject r = new JSObject();
        r.put("trocou", trocou);
        call.resolve(r);
    }

    @PluginMethod
    public void installApk(PluginCall call) {
        String url = call.getString("url");
        String sha = call.getString("sha256");
        if (url == null || sha == null) {
            call.reject("APK sem url ou sha256");
            return;
        }
        io.execute(() -> {
            try {
                File apk = apkBaixado();
                //noinspection ResultOfMethodCallIgnored
                apk.getParentFile().mkdirs();
                baixar(url, apk);
                if (!sha.equalsIgnoreCase(sha256(apk))) throw new IOException("o APK baixado não confere (sha256)");
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !getContext().getPackageManager().canRequestPackageInstalls()) {
                    // Primeira vez: o Android pede para liberar "instalar apps desta fonte" para o Estudos.
                    Intent i = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getContext().getPackageName()));
                    main.post(() -> startActivityForResult(call, i, "voltouDaPermissao"));
                    return;
                }
                abrirInstalador(call);
            } catch (Exception e) {
                call.reject("Não deu para baixar o APK novo: " + e.getMessage());
            }
        });
    }

    @ActivityCallback
    private void voltouDaPermissao(PluginCall call, ActivityResult result) {
        if (call == null) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !getContext().getPackageManager().canRequestPackageInstalls()) {
            JSObject r = new JSObject();
            r.put("semPermissao", true);
            call.resolve(r);
            return;
        }
        abrirInstalador(call);
    }

    private File apkBaixado() {
        return new File(new File(getContext().getCacheDir(), "atualizacao"), "Estudos.apk");
    }

    private void abrirInstalador(PluginCall call) {
        Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", apkBaixado());
        Intent i = new Intent(Intent.ACTION_VIEW);
        i.setDataAndType(uri, "application/vnd.android.package-archive");
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        main.post(() -> {
            try {
                getContext().startActivity(i);
                JSObject r = new JSObject();
                r.put("instalando", true);
                call.resolve(r);
            } catch (Exception e) {
                call.reject("Não deu para abrir o instalador: " + e.getMessage());
            }
        });
    }

    // ---------- Segundo plano ----------

    @Override
    protected void handleOnStop() {
        String proxima = prefs().getString("proxima", "");
        if (!proxima.isEmpty()) main.postDelayed(trocaAoSair, TROCA_AO_SAIR_MS);
    }

    @Override
    protected void handleOnStart() {
        main.removeCallbacks(trocaAoSair);
    }

    private void trocarAoSair() {
        if (getActivity() == null || getActivity().getLifecycle().getCurrentState().isAtLeast(Lifecycle.State.STARTED)) return;
        WebView web = getBridge().getWebView();
        // O site decide se dá para recarregar (nada sendo editado, login no meio etc.).
        web.evaluateJavascript("(function(){try{return !window.canReload||window.canReload()}catch(e){return false}})()", (ok) -> {
            if (!"true".equals(ok) || getActivity() == null) return;
            if (getActivity().getLifecycle().getCurrentState().isAtLeast(Lifecycle.State.STARTED)) return;
            String atual = web.getUrl();
            String caminho = "/";
            if (atual != null) {
                Uri u = Uri.parse(atual);
                caminho = (u.getEncodedPath() == null ? "/" : u.getEncodedPath()) + (u.getEncodedQuery() == null ? "" : "?" + u.getEncodedQuery())
                    // A tela fica depois do # (HashRouter).
                    + (u.getEncodedFragment() == null ? "" : "#" + u.getEncodedFragment());
            }
            trocar(caminho);
        });
    }

    // ---------- Troca e rede de segurança ----------

    private boolean trocar(String caminho) {
        SharedPreferences p = prefs();
        String proxima = p.getString("proxima", "");
        if (proxima.isEmpty() || !pronta(proxima)) return false;
        p.edit().remove("proxima").putString("emTeste", proxima).commit();
        servir(proxima);
        abrir(proxima, caminho);
        main.removeCallbacks(vigia);
        main.postDelayed(vigia, PRAZO_MS);
        return true;
    }

    /** Se a versão em teste não confirmou no prazo, volta para a anterior agora mesmo. */
    private void conferirTeste() {
        SharedPreferences p = prefs();
        String emTeste = p.getString("emTeste", "");
        if (emTeste.isEmpty()) return;
        Logger.warn("Updater", "versão " + emTeste + " não confirmou em " + PRAZO_MS + " ms; voltando");
        marcarRuim(emTeste);
        String atual = p.getString("atual", "");
        p.edit().remove("emTeste").commit();
        servir(atual);
        abrir(atual, "/");
        io.execute(this::limpar);
    }

    /** Grava a pasta que o Capacitor usa ao abrir o app ("" = o site que veio no APK). */
    private void servir(String versao) {
        String caminho = versao.isEmpty() ? "" : pasta(versao).getAbsolutePath();
        getContext()
            .getSharedPreferences(com.getcapacitor.plugin.WebView.WEBVIEW_PREFS_NAME, android.app.Activity.MODE_PRIVATE)
            .edit()
            .putString(com.getcapacitor.plugin.WebView.CAP_SERVER_PATH, caminho)
            .commit();
    }

    /** Passa a servir a versão agora e recarrega no caminho dado. */
    private void abrir(String versao, String caminho) {
        main.post(() -> {
            if (versao.isEmpty()) getBridge().getLocalServer().hostAssets("public");
            else getBridge().getLocalServer().hostFiles(pasta(versao).getAbsolutePath());
            String base = getBridge().getAppUrl().replaceAll("/+$", "");
            String c = caminho == null || caminho.isEmpty() ? "/" : caminho.startsWith("/") ? caminho : "/" + caminho;
            getBridge().getWebView().loadUrl(base + c);
        });
    }

    // ---------- Estado ----------

    private SharedPreferences prefs() {
        return getContext().getSharedPreferences(PREFS, android.app.Activity.MODE_PRIVATE);
    }

    private String binario() {
        try {
            PackageInfo i = getContext().getPackageManager().getPackageInfo(getContext().getPackageName(), 0);
            return PackageInfoCompat.getLongVersionCode(i) + "/" + i.versionName;
        } catch (Exception e) {
            return "";
        }
    }

    private JSObject estado() {
        SharedPreferences p = prefs();
        JSObject r = new JSObject();
        try {
            PackageInfo i = getContext().getPackageManager().getPackageInfo(getContext().getPackageName(), 0);
            r.put("versionCode", PackageInfoCompat.getLongVersionCode(i));
            r.put("versionName", i.versionName);
        } catch (Exception ignored) {}
        r.put("nativo", BuildConfig.NATIVO);
        r.put("atual", p.getString("atual", ""));
        r.put("proxima", p.getString("proxima", ""));
        r.put("emTeste", p.getString("emTeste", ""));
        r.put("ruins", new JSArray(ruins()));
        return r;
    }

    private List<String> ruins() {
        String s = prefs().getString("ruins", "");
        return s.isEmpty() ? new ArrayList<>() : new ArrayList<>(Arrays.asList(s.split(",")));
    }

    private void marcarRuim(String versao) {
        List<String> r = ruins();
        if (!r.contains(versao)) r.add(versao);
        while (r.size() > 10) r.remove(0);
        prefs().edit().putString("ruins", String.join(",", r)).commit();
    }

    // ---------- Arquivos ----------

    private File base() {
        return new File(getContext().getFilesDir(), "web");
    }

    private File pasta(String versao) {
        return new File(base(), versao);
    }

    private boolean pronta(String versao) {
        return new File(pasta(versao), "index.html").isFile();
    }

    /** Apaga os pacotes que não são o atual, o próximo nem o em teste. */
    private synchronized void limpar() {
        SharedPreferences p = prefs();
        List<String> manter = Arrays.asList(p.getString("atual", ""), p.getString("proxima", ""), p.getString("emTeste", ""));
        File[] fs = base().listFiles();
        if (fs == null) return;
        for (File f : fs) if (!manter.contains(f.getName())) apagar(f);
    }

    private static void apagar(File f) {
        if (f == null || !f.exists()) return;
        File[] fs = f.listFiles();
        if (fs != null) for (File c : fs) apagar(c);
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    private static void baixar(String url, File dest) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15_000);
        c.setReadTimeout(60_000);
        c.setInstanceFollowRedirects(true);
        c.setRequestProperty("Cache-Control", "no-cache");
        try {
            int code = c.getResponseCode();
            if (code / 100 != 2) throw new IOException("HTTP " + code);
            try (InputStream in = new BufferedInputStream(c.getInputStream()); OutputStream out = new FileOutputStream(dest)) {
                byte[] buf = new byte[64 * 1024];
                int n;
                while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            }
        } finally {
            c.disconnect();
        }
    }

    private static String sha256(File f) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new BufferedInputStream(new FileInputStream(f))) {
            byte[] buf = new byte[64 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) md.update(buf, 0, n);
        }
        StringBuilder sb = new StringBuilder();
        for (byte b : md.digest()) sb.append(String.format("%02x", b));
        return sb.toString();
    }

    private static void descompactar(File zip, File dest) throws IOException {
        if (!dest.mkdirs() && !dest.isDirectory()) throw new IOException("não criei a pasta");
        String raiz = dest.getCanonicalPath() + File.separator;
        try (ZipInputStream z = new ZipInputStream(new BufferedInputStream(new FileInputStream(zip)))) {
            byte[] buf = new byte[64 * 1024];
            ZipEntry e;
            while ((e = z.getNextEntry()) != null) {
                File f = new File(dest, e.getName());
                if (!f.getCanonicalPath().startsWith(raiz)) throw new IOException("caminho inválido no pacote");
                if (e.isDirectory()) {
                    //noinspection ResultOfMethodCallIgnored
                    f.mkdirs();
                    continue;
                }
                File pai = f.getParentFile();
                //noinspection ResultOfMethodCallIgnored
                if (pai != null) pai.mkdirs();
                try (OutputStream out = new FileOutputStream(f)) {
                    int n;
                    while ((n = z.read(buf)) > 0) out.write(buf, 0, n);
                }
            }
        }
    }
}
