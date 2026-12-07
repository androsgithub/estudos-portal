/* ==========================================================================
   Motor de Mídia Visual, Gráficos SVG e Mockups Didáticos (tools/visuals.js)
   Suporta: image (com lightbox), chart (bar/line), svg (presets vetoriais
   adaptados a Claro/Escuro) e code (auditoria técnica de código/ARIA/CSS).
   ========================================================================== */

window.StudyVisuals = (function () {
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. Gráficos SVG Genéricos (Bar Chart & Line/Curve Chart)
     ------------------------------------------------------------------------ */
  function renderBarChart({ title, subtitle, unit = "", targetLine = null, items = [] }) {
    const W = 680;
    const H = 246;
    const padL = 48;
    const padR = 24;
    const padT = 26;
    const padB = 56;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(
      1,
      targetLine || 0,
      ...items.map((d) => Number(d.value || 0))
    );
    const niceMax = maxVal <= 100 && maxVal >= 75 ? 100 : Math.ceil(maxVal * 1.15);

    const gridSteps = [0, 0.25, 0.5, 0.75, 1];
    const gridHtml = gridSteps
      .map((t) => {
        const y = padT + plotH * (1 - t);
        const lbl = Math.round(niceMax * t);
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="${t === 0 ? "" : "3 4"}" />
          <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="var(--text-muted)" font-size="11" font-family="var(--font-sans)" style="font-variant-numeric: tabular-nums;">${lbl}${esc(unit)}</text>`;
      })
      .join("");

    const gap = 16;
    const barW = Math.min(68, Math.max(24, (plotW - gap * (items.length + 1)) / Math.max(1, items.length)));
    const totalUsed = items.length * barW + (items.length - 1) * gap;
    const startX = padL + (plotW - totalUsed) / 2;

    const barsHtml = items
      .map((d, i) => {
        const val = Number(d.value || 0);
        const bh = Math.max(2, (val / niceMax) * plotH);
        const x = startX + i * (barW + gap);
        const y = padT + plotH - bh;
        const fill = d.color || "var(--brand-blue)";
        return `
          <g>
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${fill}" opacity="0.92" />
            <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="var(--text-main)" font-size="11.5" font-weight="700" font-family="var(--font-sans)" style="font-variant-numeric: tabular-nums;">${val}${esc(unit)}</text>
            <text x="${(x + barW / 2).toFixed(1)}" y="${H - 30}" text-anchor="middle" fill="var(--text-sub)" font-size="11.5" font-weight="600" font-family="var(--font-sans)">${esc(d.label)}</text>
            ${d.sub ? `<text x="${(x + barW / 2).toFixed(1)}" y="${H - 13}" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-sans)" style="font-variant-numeric: tabular-nums;">${esc(d.sub)}</text>` : ""}
          </g>`;
      })
      .join("");

    let targetHtml = "";
    if (targetLine != null) {
      const ty = padT + plotH * (1 - targetLine / niceMax);
      targetHtml = `
        <line x1="${padL}" y1="${ty.toFixed(1)}" x2="${W - padR}" y2="${ty.toFixed(1)}" stroke="var(--loz-done-fg)" stroke-width="1.6" stroke-dasharray="6 4" />
        <text x="${W - padR}" y="${(ty - 5).toFixed(1)}" text-anchor="end" fill="var(--loz-done-fg)" font-size="10.5" font-weight="700" font-family="var(--font-sans)" style="font-variant-numeric: tabular-nums;">Meta ${targetLine}${esc(unit)}</text>`;
    }

    return `
      <div class="visual-card">
        ${title ? `<div class="visual-head"><strong>${esc(title)}</strong>${subtitle ? `<span class="muted-xs">${esc(subtitle)}</span>` : ""}</div>` : ""}
        <div class="visual-svg-wrap">
          <svg viewBox="0 0 ${W} ${H}" width="100%" font-family="var(--font-sans)" role="img" aria-label="${esc(title || "Gráfico de barras")}">
            ${gridHtml}
            ${barsHtml}
            ${targetHtml}
          </svg>
        </div>
      </div>`;
  }

  function renderLineChart({ title, subtitle, xLabel = "", yUnit = "%", points = [], highlightIndex = null, yMax = 100 }) {
    const W = 680;
    const H = 244;
    const padL = 52;
    const padR = 28;
    const padT = 28;
    const padB = 48;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const innerPadX = 28;
    const usableW = Math.max(40, plotW - innerPadX * 2);
    const maxV = Math.max(yMax || 100, ...points.map((p) => Number(p.y || 0)));

    const grid = [0, 0.25, 0.5, 0.75, 1]
      .map((t) => {
        const y = padT + plotH * (1 - t);
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="${t === 0 ? "" : "3 4"}" />
          <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="var(--text-muted)" font-size="11" font-family="var(--font-sans)" style="font-variant-numeric: tabular-nums;">${Math.round(maxV * t)}${esc(yUnit)}</text>`;
      })
      .join("");

    const coords = points.map((p, i) => {
      const x =
        points.length <= 1
          ? padL + plotW / 2
          : padL + innerPadX + (i / (points.length - 1)) * usableW;
      const y = padT + plotH * (1 - Number(p.y || 0) / maxV);
      return { x, y, p, i };
    });

    const pathD = coords.map((c, idx) => `${idx === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const areaD =
      coords.length > 1
        ? `${pathD} L${coords[coords.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${coords[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
        : "";

    const dots = coords
      .map((c) => {
        const isHi = highlightIndex === c.i;
        return `
          <g>
            ${isHi ? `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="10" fill="var(--brand-blue)" opacity="0.18" />` : ""}
            <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${isHi ? 5 : 4}" fill="${isHi ? "var(--loz-done-fg)" : "var(--brand-blue)"}" stroke="var(--bg-card)" stroke-width="2" />
            <text x="${c.x.toFixed(1)}" y="${(c.y - 10).toFixed(1)}" text-anchor="middle" fill="${isHi ? "var(--loz-done-fg)" : "var(--text-main)"}" font-size="11" font-weight="700" font-family="var(--font-sans)" style="font-variant-numeric: tabular-nums;">${c.p.y}${esc(yUnit)}</text>
            <text x="${c.x.toFixed(1)}" y="${H - 20}" text-anchor="middle" fill="var(--text-sub)" font-size="11" font-family="var(--font-sans)" style="font-variant-numeric: tabular-nums;">${esc(c.p.x)}</text>
          </g>`;
      })
      .join("");

    return `
      <div class="visual-card">
        ${title ? `<div class="visual-head"><strong>${esc(title)}</strong>${subtitle ? `<span class="muted-xs">${esc(subtitle)}</span>` : ""}</div>` : ""}
        <div class="visual-svg-wrap">
          <svg viewBox="0 0 ${W} ${H}" width="100%" font-family="var(--font-sans)" role="img" aria-label="${esc(title || "Gráfico de linha")}">
            ${grid}
            ${areaD ? `<path d="${areaD}" fill="var(--brand-blue)" opacity="0.09" />` : ""}
            ${pathD ? `<path d="${pathD}" fill="none" stroke="var(--brand-blue)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />` : ""}
            ${dots}
            ${xLabel ? `<text x="${W / 2}" y="${H - 4}" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-sans)">${esc(xLabel)}</text>` : ""}
          </svg>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     2. Presets Vetoriais SVG Didáticos (Mockups de UI, Fitts, Norman, Fóvea, WCAG)
     ------------------------------------------------------------------------ */
  const SVG_PRESETS = {
    "fitts-mobile-compare": () => `
      <svg viewBox="0 0 680 250" width="100%" font-family="var(--font-sans)" role="img" aria-label="Comparativo de dois layouts mobile (Layout A e Layout B)">
        <!-- Layout A (Neutro — sem rótulo de julgamento) -->
        <rect x="26" y="14" width="290" height="222" rx="6" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="44" y="38" fill="var(--text-main)" font-size="12.5" font-weight="700">LAYOUT A</text>
        <rect x="44" y="50" width="66" height="22" rx="2" fill="var(--brand-blue)" opacity="0.92"/>
        <text x="77" y="65" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700" style="font-variant-numeric: tabular-nums;">Novo (22px)</text>
        <circle cx="222" cy="204" r="14" fill="var(--bg-surface)" stroke="var(--text-muted)" stroke-width="1.5"/>
        <text x="222" y="208" text-anchor="middle" fill="var(--text-sub)" font-size="8.5" font-weight="700">Polegar</text>
        <rect x="195" y="150" width="104" height="34" rx="3" fill="#ae2e24"/>
        <text x="247" y="171" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">APAGAR TUDO</text>

        <!-- Layout B (Neutro — sem arco verde nem rótulo de julgamento) -->
        <rect x="364" y="14" width="290" height="222" rx="6" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="382" y="38" fill="var(--text-main)" font-size="12.5" font-weight="700">LAYOUT B</text>
        <rect x="556" y="48" width="80" height="24" rx="2" fill="var(--bg-surface)" stroke="var(--border-strong)"/>
        <text x="596" y="64" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-weight="600">Menu ⋮</text>
        <rect x="448" y="168" width="176" height="48" rx="4" fill="#2563eb"/>
        <text x="536" y="196" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="700" style="font-variant-numeric: tabular-nums;">+ Nova Tarefa (48px)</text>
        <circle cx="536" cy="208" r="0" fill="none"/>
      </svg>`,

    "foveal-vision-screen": () => `
      <svg viewBox="0 0 680 230" width="100%" font-family="var(--font-sans)" role="img" aria-label="Cenário em tela: formulário em monitor de 27 polegadas">
        <rect x="20" y="14" width="640" height="202" rx="4" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <rect x="20" y="14" width="640" height="28" rx="2" fill="var(--bg-surface)"/>
        <line x1="20" y1="42" x2="660" y2="42" stroke="var(--border)"/>
        <circle cx="38" cy="28" r="4" fill="#f87168"/><circle cx="52" cy="28" r="4" fill="#f5cd47"/><circle cx="66" cy="28" r="4" fill="#4bce97"/>
        <text x="90" y="32" fill="var(--text-muted)" font-size="11" style="font-variant-numeric: tabular-nums;">Monitor 27" — Formulário de Cadastro</text>

        <!-- Alerta estático no topo direito (sem spoiler!) -->
        <rect x="486" y="52" width="154" height="32" rx="2" fill="var(--loz-err-bg)" stroke="#ae2e24" stroke-dasharray="4 3"/>
        <text x="563" y="72" text-anchor="middle" fill="var(--loz-err-fg)" font-size="11" font-weight="700">Erro: CPF inválido</text>

        <!-- Formulário à esquerda -->
        <rect x="44" y="58" width="190" height="24" rx="2" fill="var(--bg-card)" stroke="var(--border)"/>
        <rect x="44" y="92" width="190" height="24" rx="2" fill="var(--bg-card)" stroke="var(--border)"/>
        <rect x="44" y="138" width="110" height="36" rx="3" fill="#2563eb"/>
        <text x="99" y="160" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Salvar</text>

        <!-- Indicador neutro do foco do clique -->
        <circle cx="99" cy="156" r="28" fill="var(--brand-blue)" opacity="0.12" stroke="var(--brand-blue)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="164" y="160" fill="var(--text-sub)" font-size="11.5" font-weight="600">← Ponto de foco do clique</text>
      </svg>`,

    "foveal-vision-explained": () => `
      <svg viewBox="0 0 680 230" width="100%" font-family="var(--font-sans)" role="img" aria-label="Explicação: Visão Foveal vs Periférica em Monitor Grande">
        <rect x="20" y="14" width="640" height="202" rx="4" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <rect x="20" y="14" width="640" height="28" rx="2" fill="var(--bg-surface)"/>
        <line x1="20" y1="42" x2="660" y2="42" stroke="var(--border)"/>
        <circle cx="38" cy="28" r="4" fill="#f87168"/><circle cx="52" cy="28" r="4" fill="#f5cd47"/><circle cx="66" cy="28" r="4" fill="#4bce97"/>
        <text x="90" y="32" fill="var(--text-muted)" font-size="11" style="font-variant-numeric: tabular-nums;">Monitor 27" — Diagnóstico de Campo Visual</text>

        <rect x="470" y="52" width="174" height="32" rx="2" fill="var(--loz-err-bg)" stroke="#ae2e24" stroke-dasharray="4 3"/>
        <text x="557" y="72" text-anchor="middle" fill="var(--loz-err-fg)" font-size="10.5" font-weight="700" style="font-variant-numeric: tabular-nums;">Erro: CPF inválido (~45° fora)</text>

        <rect x="44" y="58" width="190" height="24" rx="2" fill="var(--bg-card)" stroke="var(--border)"/>
        <rect x="44" y="92" width="190" height="24" rx="2" fill="var(--bg-card)" stroke="var(--border)"/>
        <rect x="44" y="138" width="110" height="36" rx="3" fill="#2563eb"/>
        <text x="99" y="160" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Salvar</text>

        <circle cx="99" cy="156" r="42" fill="var(--brand-blue)" opacity="0.16" stroke="var(--brand-blue)" stroke-width="2"/>
        <circle cx="99" cy="156" r="105" fill="none" stroke="var(--text-sub)" stroke-dasharray="5 5" opacity="0.55"/>
        <text x="150" y="196" fill="var(--brand-blue)" font-size="11.5" font-weight="700" style="font-variant-numeric: tabular-nums;">Fóvea (~2°): foco do clique</text>
        <text x="355" y="150" fill="var(--text-sub)" font-size="11.5" font-weight="600">Visão Periférica: baixa acuidade p/ texto estático</text>
      </svg>`,

    "norman-gulfs-diagram": () => `
      <svg viewBox="0 0 680 215" width="100%" font-family="var(--font-sans)" role="img" aria-label="Golfos da Execução e Avaliação de Don Norman">
        <rect x="26" y="66" width="165" height="84" rx="3" fill="var(--bg-selected)" stroke="var(--brand-blue)" stroke-width="1.8"/>
        <text x="108" y="102" text-anchor="middle" fill="var(--brand-blue)" font-size="13.5" font-weight="700">META HUMANA</text>
        <text x="108" y="122" text-anchor="middle" fill="var(--text-sub)" font-size="11">Intenção e Modelo Mental</text>

        <rect x="489" y="66" width="165" height="84" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.8"/>
        <text x="571" y="102" text-anchor="middle" fill="var(--text-main)" font-size="13.5" font-weight="700">SISTEMA / TELA</text>
        <text x="571" y="122" text-anchor="middle" fill="var(--text-sub)" font-size="11">Estado Interno &amp; Controles</text>

        <!-- Golfo da Execução (Topo) -->
        <path d="M196 86 Q340 16 482 86" fill="none" stroke="var(--brand-blue)" stroke-width="2.2" marker-end="url(#arrBlue)"/>
        <rect x="242" y="16" width="196" height="44" rx="2" fill="var(--bg-card)" stroke="var(--brand-blue)"/>
        <text x="340" y="35" text-anchor="middle" fill="var(--brand-blue)" font-size="11.5" font-weight="700">GOLFO DA EXECUÇÃO</text>
        <text x="340" y="51" text-anchor="middle" fill="var(--text-muted)" font-size="10">Significantes • Mapeamento • Restrições</text>

        <!-- Golfo da Avaliação (Base) -->
        <path d="M482 132 Q340 202 196 132" fill="none" stroke="var(--loz-done-fg)" stroke-width="2.2" marker-end="url(#arrGreen)"/>
        <rect x="242" y="156" width="196" height="44" rx="2" fill="var(--bg-card)" stroke="var(--loz-done-fg)"/>
        <text x="340" y="175" text-anchor="middle" fill="var(--loz-done-fg)" font-size="11.5" font-weight="700">GOLFO DA AVALIAÇÃO</text>
        <text x="340" y="191" text-anchor="middle" fill="var(--text-muted)" font-size="10" style="font-variant-numeric: tabular-nums;">Feedback (&lt;100ms) • Status Visível</text>

        <defs>
          <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--brand-blue)"/>
          </marker>
          <marker id="arrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--loz-done-fg)"/>
          </marker>
        </defs>
      </svg>`,

    "ui-flaw-checkout": () => `
      <svg viewBox="0 0 680 258" width="100%" font-family="var(--font-sans)" role="img" aria-label="Mockup de Tela de Checkout com Violações de IHC para Auditoria">
        <rect x="95" y="10" width="490" height="238" rx="4" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <rect x="95" y="10" width="490" height="34" rx="2" fill="var(--bg-surface)"/>
        <line x1="95" y1="44" x2="585" y2="44" stroke="var(--border)"/>
        <text x="118" y="31" fill="var(--text-main)" font-size="12.5" font-weight="700" style="font-variant-numeric: tabular-nums;">Liquidação SPI — Mensagem ISO-20022 pacs.008</text>

        <!-- Campo 1 com borda só vermelha e texto cinza claríssimo (sem pista textual!) -->
        <text x="118" y="64" fill="#a8b0bb" font-size="10.5">DictKey EndToEnd</text>
        <rect x="118" y="72" width="444" height="30" rx="2" fill="#ffffff" stroke="#ef4444" stroke-width="2"/>
        <text x="130" y="91" fill="#374151" font-size="11.5">andre@email.com</text>

        <!-- Violação de Proximidade Gestalt: label colada no input de cima (sem spoiler!) -->
        <text x="118" y="114" fill="var(--text-sub)" font-size="10.5">Montante Fiduciário (BRL)</text>
        <rect x="118" y="138" width="444" height="30" rx="2" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
        <text x="130" y="157" fill="#374151" font-size="11.5" style="font-variant-numeric: tabular-nums;">150,00</text>

        <!-- Botão primário sem significante vs Destrutivo verde gigante -->
        <text x="118" y="212" fill="var(--text-muted)" font-size="11">efetivar pacs.008</text>
        <rect x="234" y="186" width="236" height="44" rx="3" fill="#16a34a"/>
        <text x="352" y="213" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">ENCERRAR MINHA CONTA</text>
      </svg>`,

    "wcag-contrast-audit": () => `
      <svg viewBox="0 0 680 185" width="100%" font-family="var(--font-sans)" role="img" aria-label="Comparativo Visual de Contraste WCAG">
        <rect x="22" y="16" width="200" height="152" rx="2" fill="#ffffff" stroke="#e7e5e4" stroke-width="1.5"/>
        <text x="122" y="54" text-anchor="middle" fill="#999999" font-size="18" font-weight="700" style="font-variant-numeric: tabular-nums;">Texto #999</text>
        <text x="122" y="80" text-anchor="middle" fill="#999999" font-size="12">sobre fundo #FFFFFF</text>
        <rect x="52" y="106" width="140" height="28" rx="2" fill="#ffeceb"/>
        <text x="122" y="124" text-anchor="middle" fill="#ae2e24" font-size="11.5" font-weight="800" style="font-variant-numeric: tabular-nums;">2.85:1 • REPROVA AA</text>

        <rect x="240" y="16" width="200" height="152" rx="2" fill="#ffffff" stroke="#e7e5e4" stroke-width="1.5"/>
        <text x="340" y="54" text-anchor="middle" fill="#767676" font-size="18" font-weight="700" style="font-variant-numeric: tabular-nums;">Texto #767676</text>
        <text x="340" y="80" text-anchor="middle" fill="#767676" font-size="12">sobre fundo #FFFFFF</text>
        <rect x="270" y="106" width="140" height="28" rx="2" fill="#eff6ff"/>
        <text x="340" y="124" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="800" style="font-variant-numeric: tabular-nums;">4.54:1 • APROVA AA</text>

        <rect x="458" y="16" width="200" height="152" rx="2" fill="#ffffff" stroke="#e7e5e4" stroke-width="1.5"/>
        <text x="558" y="54" text-anchor="middle" fill="#595959" font-size="18" font-weight="700" style="font-variant-numeric: tabular-nums;">Texto #595959</text>
        <text x="558" y="80" text-anchor="middle" fill="#595959" font-size="12">sobre fundo #FFFFFF</text>
        <rect x="488" y="106" width="140" height="28" rx="2" fill="#dcfff1"/>
        <text x="558" y="124" text-anchor="middle" fill="#1f845a" font-size="11.5" font-weight="800" style="font-variant-numeric: tabular-nums;">7.00:1 • APROVA AAA</text>
      </svg>`,
  };

  /* ------------------------------------------------------------------------
     3. Renderizador Unificado de Estímulo Visual (para Questões, Drawer e Cards)
     ------------------------------------------------------------------------ */
  function renderVisual(visual) {
    if (!visual) return "";
    if (visual.type === "image") {
      return `
        <figure class="visual-card visual-image-card">
          ${visual.title ? `<div class="visual-head"><strong>${esc(visual.title)}</strong><span class="muted-xs">Clique para ampliar</span></div>` : ""}
          <img src="${esc(visual.src)}" alt="${esc(visual.alt || visual.title || "Ilustração")}" class="visual-img zoomable-img" loading="eager" decoding="async" />
          ${visual.caption ? `<figcaption class="visual-caption">${esc(visual.caption)}</figcaption>` : ""}
        </figure>`;
    }
    if (visual.type === "svg") {
      const svgInner = visual.preset && SVG_PRESETS[visual.preset] ? SVG_PRESETS[visual.preset]() : visual.raw || "";
      return `
        <div class="visual-card">
          ${visual.title ? `<div class="visual-head"><strong>${esc(visual.title)}</strong><span class="muted-xs">Clique para ampliar</span></div>` : ""}
          <div class="visual-svg-wrap zoomable-svg" title="Clique para ampliar">${svgInner}</div>
          ${visual.caption ? `<div class="visual-caption">${esc(visual.caption)}</div>` : ""}
        </div>`;
    }
    if (visual.type === "chart") {
      const rawChart = visual.chartType === "line" ? renderLineChart(visual) : renderBarChart(visual);
      return rawChart.replace('class="visual-svg-wrap"', 'class="visual-svg-wrap zoomable-svg" title="Clique para ampliar"');
    }
    if (visual.type === "code") {
      return `
        <div class="visual-card visual-code-card">
          <div class="visual-head">
            <strong>${esc(visual.title || "Trecho para Auditoria")}</strong>
            <span class="lozenge lozenge-todo">${esc(visual.lang || "HTML")}</span>
          </div>
          <pre class="visual-code-pre"><code>${esc(visual.code)}</code></pre>
        </div>`;
    }
    return "";
  }

  return {
    renderVisual,
    renderBarChart,
    renderLineChart,
  };
})();
