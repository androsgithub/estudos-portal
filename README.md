# Estudos

Site de estudos: vídeos curtos, questões e cartões de revisão. No ar em https://androsgithub.github.io/estudos-portal/

React 19, TypeScript, Vite e Tailwind 4. O progresso fica no navegador e, para quem entra com a conta, também no Supabase. As telas e regras estão em [`design.md`](design.md).

```powershell
npm install
npm run dev      # http://localhost:5174
npm test         # confere questões, cartões, imagens, prazos e sincronização
npm run build
npm run publicar # confere, gera e põe no ar
```

O código fica no branch `codigo`. O `main` guarda só o site pronto, que o GitHub Pages mostra: não edite nada nele.

## Conteúdo

- `data/catalog.json`: matérias, módulos, capas e vídeos.
- `data/<materia>/<modulo>.json`: questões e cartões. **Não mude os `id`:** o progresso salvo depende deles.
- `data/<materia>/aulas.json`: aulas da matéria e os trechos usados (minuto e nome).
- `data/<materia>/estudo/<modulo>.json`: `topics` (resumo e exemplos), `readings` (leitura indicada) e `sources` (de qual trecho saiu cada questão e cartão).
- `public/assets/<materia>/`: imagens das questões, citadas como `./assets/<materia>/arquivo.webp`.
- `public/capas/`: capas em voxel (SVG, 360 × 640) e quadros dos vídeos.
- `src/ui/presets.tsx`: desenhos citados por `"type": "svg", "preset": "…"`.

Um trecho se escreve `"5@8:25"`: aula 5, aos 8:25. Em `sources`, `[]` quer dizer que o ponto não está nas aulas, e o site avisa isso. Se a aula cobre só uma parte, `extras` guarda a frase que diz o que é complemento. Os testes falham se uma questão ficar sem origem ou se o minuto passar do fim da aula.

**Para um vídeo aparecer,** ponha o id do YouTube no campo `youtube` do catálogo (em `https://youtu.be/AbC123`, é `AbC123`). Com o campo vazio, o vídeo não aparece.
