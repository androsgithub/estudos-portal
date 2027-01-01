package io.github.androsgithub.estudos;

import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Handler;
import android.os.Looper;
import android.view.Window;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Pinta o fundo e os ícones das barras do sistema com o tema escolhido no app, que pode não ser o do celular. */
@CapacitorPlugin(name = "Bars")
public class BarsPlugin extends Plugin {

    private final Handler main = new Handler(Looper.getMainLooper());
    private Boolean dark;

    @PluginMethod
    public void paint(PluginCall call) {
        dark = call.getBoolean("dark", false);
        main.post(this::apply);
        call.resolve();
    }

    /** Girar a tela ou abrir o teclado faz o SystemBars do Capacitor repintar com o tema do celular: pinta de novo depois dele. */
    @Override
    protected void handleOnConfigurationChanged(Configuration newConfig) {
        main.post(this::apply);
    }

    private void apply() {
        if (dark == null || getActivity() == null) return;
        Window window = getActivity().getWindow();
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(window, window.getDecorView());
        bars.setAppearanceLightStatusBars(!dark);
        bars.setAppearanceLightNavigationBars(!dark);
        // As mesmas cores de fundo do site (bg, no design.md).
        window.getDecorView().setBackgroundColor(Color.parseColor(dark ? "#101012" : "#FFFFFF"));
    }
}
