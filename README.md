# Estudos

Site de estudos: vídeos curtos, questões e cartões de revisão. No ar em https://androsgithub.github.io/estudos-portal/

React 19, TypeScript, Vite, Tailwind 4, shadcn e TipTap (editor das notas). O progresso e as notas ficam no navegador e, para quem entra com a conta, também no Supabase. As telas e regras estão em [`design.md`](design.md).

```powershell
npm install
npm run dev      # http://localhost:5174
npm test         # confere questões, cartões, imagens, prazos e sincronização
npm run build
npm run publicar # confere, gera e põe no ar, com a versão do app
npm run apk      # só um APK de teste, em apk/
```

O código fica no branch `codigo`. O `main` guarda só o site pronto, que o GitHub Pages mostra: não edite nada nele.

## Conteúdo

- `data/catalog.json`: matérias, módulos, capas, cor de cada módulo (o fundo da capa) e vídeos, com a `week` de cada um. `after`, no módulo, diz o que estudar antes dele (`"matematica/02-calculo"`, ou até uma semana: `"matematica/02-calculo/semana/2"`): a tela Hoje espera isso.
- `data/<materia>/<modulo>.json`: questões e cartões. Sem este arquivo e sem treino, o módulo mostra só a trilha (os `topics`) e os materiais. **Não mude os `id`:** o progresso salvo depende deles.
- `data/<materia>/aulas.json`: aulas da matéria e os trechos usados (minuto e nome). Em matéria com `shelf`, só as aulas citadas em `sources` ou nos exemplos, sem `lessons` no catálogo.
- `data/<materia>/estudo/<modulo>.json`: `weeks` (`title` e `detail` de cada semana; em módulo de treino, os títulos são os das partes, sem o diagnóstico), `topics` (resumo, exemplos e o `icon` do assunto, que precisa estar em `src/ui/topicIcons.ts`), `readings` (leitura indicada nas aulas), `shelf` (vídeos e leituras de outras pessoas, com `week` e, nas leituras, `kind`: livro, pdf, artigo ou documentação; página de livro só entra se a licença permitir; `open` troca o texto do link quando a leitura não é um PDF) e `sources` (de qual trecho saiu cada questão e cartão).
- `data/<materia>/treino/<modulo>.json`: treino em voz alta. `kinds` são os tipos de desvio: **não mude a ordem,** as contagens salvas dependem dela. Cada parte tem os `minutes` da gravação, as frases `[o que dizer, o que conferir]` do seu `kind`, a instrução delas em `say` e, se precisar, o `limit` de desvios por minuto para passar (sem ele, 1); o diagnóstico tem `talks`, as falas para gravar. Matéria sem aulas não tem `aulas.json`, e os módulos dela não têm `lessons` no catálogo.
- `data/eloquencia/fala/exercicios.json`: os exercícios de fala, por tipo. Cada um tem `say` (a instrução) e `sounds` (o site põe as cinco vogais) ou `text`; `seconds` liga a contagem. **Não mude os `id`.**
- `public/assets/<materia>/`: imagens das questões, citadas como `./assets/<materia>/arquivo.webp`.
- `public/capas/`: capas em voxel (SVG, 360 × 640) e quadros dos vídeos.
- `src/drawings/<materia>/<modulo>.tsx`: o desenho de cada exemplo. A chave é o título do exemplo, igual ao do JSON. As peças ficam em `src/drawings/kit.tsx`.
- `code` em um exemplo do JSON de estudo: `lang`, `text` e `out`, o código em uso e a saída real. Quem pinta é `src/lib/paint.ts`.
- `src/ui/presets.tsx`: desenhos citados por `"type": "svg", "preset": "…"`.

**Semanas:** com `weeks`, todo item de `topics`, `questions`, `flashcards` e `videos` precisa de `"week": 1`, 2, 3… (os testes conferem). **Assunto novo entra no fim de `topics`:** a posição é o endereço dele, usado nas notas; a tela ordena pela semana.

Um trecho se escreve `"5@8:25"`: aula 5, aos 8:25. Em matéria sem aulas, o id do vídeo da `shelf` fica no lugar do número: `"DdoncfOdru8@14:30"`. Em `sources`, `[]` quer dizer que o ponto não está nas aulas, e o site avisa isso. Se a aula cobre só uma parte, `extras` guarda a frase que diz o que é complemento. Os testes falham se uma questão ficar sem origem, se o minuto passar do fim da aula ou se um exemplo ficar sem desenho.

**Para um vídeo aparecer,** ponha o id do YouTube no campo `youtube` do catálogo (em `https://youtu.be/AbC123`, é `AbC123`). Com o campo vazio, o vídeo não aparece.

## App de Android

O APK é o site dentro do Capacitor 8 (`capacitor.config.ts`, `android/`, `src/native/`). Precisa do JDK 21 em `JAVA_HOME` e do Android SDK em `ANDROID_HOME`, com `platform-tools`, `platforms;android-36` e `build-tools;35.0.0`.

- `npm run publicar` manda o site em um `.zip` para a release `atualizacoes` do GitHub e grava `app/versao.json` no site. O app instalado lê esse arquivo e baixa o pacote sozinho.
- Um APK novo só é gerado quando muda a parte nativa: `android/`, `capacitor.config.ts` ou um plugin. Aí o app pede para instalar. Cada APK tem a sua release, `vVERSAO`, com o arquivo `Estudos.apk`; o mais novo fica sempre em https://github.com/androsgithub/estudos-portal/releases/latest.
- **A chave:** `android/estudos.jks` e `android/keystore.properties` são criados no primeiro APK e ficam fora do git. **Guarde uma cópia dos dois:** sem eles, a versão nova não instala por cima da antiga.
- Os avisos são calculados em `src/lib/reminders.ts` e agendados em `src/native/reminders.ts`.
- `UpdaterPlugin.java` troca o site e volta para a versão anterior se a nova não abrir.

## Login

Google, senha ou link por e-mail. Para ligar, uma vez, nos painéis:

1. Google Cloud, no mesmo projeto do Fila, **Clientes › Criar cliente › Aplicativo da Web**. Em **URIs de redirecionamento autorizados**: `https://tpfaqyydsckvxmmlhfrc.supabase.co/auth/v1/callback`.
2. Supabase, **Authentication › Sign In / Providers › Google**: ligar e colar o ID e a chave secreta do cliente.
3. Supabase, **Authentication › URL Configuration › Redirect URLs**: `https://androsgithub.github.io/estudos-portal/` e `io.github.androsgithub.estudos://login`.

O passo 3 também vale para o link por e-mail.

## Banco (Supabase)

- `notes`: as notas, só da própria pessoa.
- `published_notes`: a cópia publicada de cada nota. Quem não é dono só lê pela função `read_published_note`, com o código do link; não dá para listar.
- Imagens: `notas` é particular; `notas-publicas` guarda só as imagens das notas publicadas.
- `study_notes`: notas da primeira versão do site. São convertidas ao entrar na conta.
