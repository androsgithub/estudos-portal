/* ==========================================================================
   Aplicação Principal Jira-like — Estudos Hub (tools/app.js)
   Lucide Icons + Ultrawide (21:9 / 32:9) + Mobile Thumb Zone (<860px)
   ========================================================================== */

(function () {
  let catalog = null;
  const moduleCache = {};
  const quizSessionCache = {};

  let activeQuizSession = null;
  let activeFcSession = null;

  const els = {
    sidebar: document.getElementById("sidebar"),
    mobileOverlay: document.getElementById("mobileOverlay"),
    starredList: document.getElementById("starredList"),
    subjectsTree: document.getElementById("subjectsTree"),
    mainContent: document.getElementById("mainContent"),
    detailDrawer: document.getElementById("detailDrawer"),
    drawerKey: document.getElementById("drawerKey"),
    drawerStatusPill: document.getElementById("drawerStatusPill"),
    drawerBody: document.getElementById("drawerBody"),
    globalSearch: document.getElementById("globalSearch"),
    mobileSearchBar: document.getElementById("mobileSearchBar"),
    mobileSearchInput: document.getElementById("mobileSearchInput"),
    globalErrorBadge: document.getElementById("globalErrorBadge"),
    mErrorDot: document.getElementById("mErrorDot"),
    syncDot: document.getElementById("syncDot"),
    syncLabel: document.getElementById("syncLabel"),
    authModal: document.getElementById("authModal"),
    loggedOutView: document.getElementById("loggedOutView"),
    loggedInView: document.getElementById("loggedInView"),
    userEmailDisplay: document.getElementById("userEmailDisplay"),
    authFeedback: document.getElementById("authFeedback"),
    imgLightboxModal: document.getElementById("imgLightboxModal"),
    lightboxBody: document.getElementById("lightboxBody"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxCaption: document.getElementById("lightboxCaption"),
  };

  function isMobileViewport() {
    return window.innerWidth <= 860;
  }

  function isDrawerOverlayViewport() {
    return window.innerWidth < 1360;
  }

  function refreshIcons(root) {
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons(root ? { attrs: {}, nameAttr: "data-lucide" } : undefined);
    }
  }

  function setWorkspaceHtml(html) {
    els.mainContent.innerHTML = `<div class="workspace-inner">${html}</div>`;
    refreshIcons();
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function prettifyMath(raw) {
    return raw
      .replace(/\\cdot/g, " · ")
      .replace(/\\times/g, " × ")
      .replace(/\\log_2/g, "log₂")
      .replace(/\\log_\{2\}/g, "log₂")
      .replace(/\\le/g, "≤")
      .replace(/\\ge/g, "≥")
      .replace(/\\neq/g, "≠")
      .replace(/\\approx/g, "≈")
      .replace(/\\to|\\rightarrow/g, "→")
      .replace(/\\leftrightarrow/g, "↔")
      .replace(/\\pm/g, "±")
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1) / ($2)")
      .replace(/\\text\{([^}]+)\}/g, "$1")
      .replace(/\\_/g, "_")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatInlineMarkdown(escapedText) {
    let html = escapedText;
    // Display math $$...$$
    html = html.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => `<div class="math-block">${prettifyMath(m)}</div>`);
    // Inline math $...$
    html = html.replace(/\$([^$\n]+?)\$/g, (_, m) => `<span class="math-inline">${prettifyMath(m)}</span>`);
    // Inline code `...`
    html = html.replace(/`([^`\n]+?)`/g, '<code class="inline-code">$1</code>');
    // Highlight ==...==
    html = html.replace(/==([^=\n]+?)==/g, '<mark class="rich-mark">$1</mark>');
    // Bold **...**
    html = html.replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
    // Italic *...* (only when not surrounded by spaces)
    html = html.replace(/(^|[\s(])\*([^*\n]+?)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");
    return html;
  }

  function renderRichText(str) {
    if (!str) return "";
    const escaped = escapeHtml(str);
    const lines = escaped.split(/\r?\n/);
    const out = [];
    let inList = false;

    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      if (/^[-•]\s+/.test(trimmed)) {
        if (!inList) {
          out.push('<ul class="rich-list">');
          inList = true;
        }
        out.push(`<li>${formatInlineMarkdown(trimmed.replace(/^[-•]\s+/, ""))}</li>`);
      } else {
        if (inList) {
          out.push("</ul>");
          inList = false;
        }
        if (trimmed === "") {
          continue;
        }
        out.push(`<p>${formatInlineMarkdown(trimmed)}</p>`);
      }
    }
    if (inList) out.push("</ul>");
    return `<div class="rich-text">${out.join("")}</div>`;
  }

  function renderVisualSafe(visual) {
    if (!visual || !window.StudyVisuals) return "";
    return window.StudyVisuals.renderVisual(visual);
  }

  function openLightbox(src, caption) {
    if (!els.imgLightboxModal || !els.lightboxBody) return;
    els.lightboxBody.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(caption || "Visualização ampliada")}" />`;
    els.lightboxCaption.textContent = caption || "Visualização ampliada";
    els.imgLightboxModal.classList.remove("hidden");
    refreshIcons();
  }

  function openLightboxSvg(svgEl, caption) {
    if (!els.imgLightboxModal || !els.lightboxBody || !svgEl) return;
    els.lightboxBody.innerHTML = "";
    const clone = svgEl.cloneNode(true);
    clone.removeAttribute("width");
    clone.removeAttribute("height");
    els.lightboxBody.appendChild(clone);
    els.lightboxCaption.textContent = caption || "Diagrama ampliado";
    els.imgLightboxModal.classList.remove("hidden");
    refreshIcons();
  }

  function closeLightbox() {
    if (!els.imgLightboxModal) return;
    els.imgLightboxModal.classList.add("hidden");
  }

  function formatQuizKeyLabel(quizKey) {
    if (!quizKey) return "Bateria";
    if (quizKey === "caderno-de-erros") return "Caderno de Erros";
    if (quizKey.startsWith("mixed-")) {
      const m = quizKey.match(/^mixed-(\d+)-/);
      return m ? `Simulado Misto (${m[1]} módulos)` : "Simulado Misto";
    }
    if (catalog) {
      for (const s of catalog.subjects) {
        for (const mod of s.modules) {
          if (mod.key === quizKey) return `${mod.code} — ${mod.shortTitle}`;
        }
      }
    }
    return quizKey;
  }

  function statusLozenge(status) {
    const map = {
      todo: ["lozenge-todo", "TO DO"],
      in_progress: ["lozenge-prog", "IN PROGRESS"],
      review: ["lozenge-rev", "REVISAR"],
      done: ["lozenge-done", "DOMINADO"],
    };
    const [cls, label] = map[status] || map.todo;
    return `<span class="lozenge ${cls}">${label}</span>`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function syncMobileOverlay() {
    const sidebarOpen = !els.sidebar.classList.contains("collapsed");
    const drawerOpen = !els.detailDrawer.classList.contains("hidden");
    if (isMobileViewport()) {
      els.mobileOverlay.classList.toggle("hidden", !sidebarOpen && !drawerOpen);
      return;
    }
    if (isDrawerOverlayViewport()) {
      els.mobileOverlay.classList.toggle("hidden", !drawerOpen);
      return;
    }
    els.mobileOverlay.classList.add("hidden");
  }

  function closeMobileNavigation() {
    if (isMobileViewport()) {
      els.sidebar.classList.add("collapsed");
      syncMobileOverlay();
    }
  }

  async function loadCatalog() {
    const res = await fetch("./data/catalog.json");
    catalog = await res.json();
  }

  async function getModuleData(moduleKey) {
    if (moduleCache[moduleKey]) return moduleCache[moduleKey];
    let targetFile = null;
    for (const subj of catalog.subjects) {
      for (const mod of subj.modules) {
        if (mod.key === moduleKey) targetFile = mod.dataFile;
      }
    }
    if (!targetFile) throw new Error("Módulo não encontrado: " + moduleKey);
    const res = await fetch(targetFile);
    const data = await res.json();
    moduleCache[moduleKey] = data;
    return data;
  }

  async function loadAllModules() {
    const promises = [];
    for (const subj of catalog.subjects) {
      for (const mod of subj.modules) {
        promises.push(getModuleData(mod.key));
      }
    }
    return Promise.all(promises);
  }

  /* ------------------------------------------------------------------------
     Sidebar, Mobile Bottom Nav & Sync Header
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    if (!catalog) return;
    const st = window.StudyStore.getState();
    const hashParams = parseHash();

    document.getElementById("navDashboard").classList.toggle("active", hashParams.view === "dashboard");
    document.getElementById("navMixed").classList.toggle("active", hashParams.view === "mixed");
    document.getElementById("navErrors").classList.toggle("active", hashParams.view === "errors");

    document.getElementById("mNavDash")?.classList.toggle("active", hashParams.view === "dashboard");
    document.getElementById("mNavMixed")?.classList.toggle("active", hashParams.view === "mixed");
    document.getElementById("mNavErrors")?.classList.toggle("active", hashParams.view === "errors");
    document.getElementById("mNavSubjects")?.classList.toggle("active", hashParams.view === "module");

    const errCount = Object.values(st.mastery).filter((m) => m.needs_review).length;
    els.globalErrorBadge.textContent = errCount;
    els.globalErrorBadge.classList.toggle("hidden", errCount === 0);
    els.mErrorDot?.classList.toggle("hidden", errCount === 0);

    // Favoritos (Starred)
    const starredItems = [];
    for (const subj of catalog.subjects) {
      for (const mod of subj.modules) {
        if (st.modules[mod.key]?.starred) {
          starredItems.push({ subj, mod });
        }
      }
    }
    if (starredItems.length === 0) {
      els.starredList.innerHTML = `<div class="muted-xs" style="padding: 4px 12px;">Clique na estrela de um módulo para fixar aqui.</div>`;
    } else {
      els.starredList.innerHTML = starredItems
        .map(
          ({ mod }) => `
        <a href="#module=${encodeURIComponent(mod.key)}&tab=quiz" class="module-link ${hashParams.module === mod.key ? "active" : ""}">
          <span style="display:flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <i data-lucide="star" style="width:13px;height:13px;color:#f59e0b;fill:#f59e0b;"></i>
            <span>${escapeHtml(mod.shortTitle)}</span>
          </span>
        </a>`
        )
        .join("");
    }

    // Árvore de Matérias -> Submatérias
    els.subjectsTree.innerHTML = catalog.subjects
      .map((subj) => {
        const iconName = /^[a-z0-9-]+$/i.test(subj.icon || "") ? subj.icon : "layers";
        const modsHtml = subj.modules
          .map((mod) => {
            const meta = st.modules[mod.key];
            const best = meta?.best_score_pct != null ? `${Math.round(meta.best_score_pct)}%` : "";
            const isAct = hashParams.module === mod.key;
            return `
              <a href="#module=${encodeURIComponent(mod.key)}&tab=${hashParams.tab || "quiz"}" class="module-link ${isAct ? "active" : ""}">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(mod.shortTitle)}</span>
                ${best ? `<span class="module-score-mini">${best}</span>` : ""}
              </a>`;
          })
          .join("");
        return `
          <div class="subject-group">
            <div class="subject-header">
              <span class="subject-badge" style="background:${subj.color || "#0c66e4"}">
                <i data-lucide="${escapeHtml(iconName)}"></i>
              </span>
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(subj.title)}</span>
            </div>
            <div>${modsHtml}</div>
          </div>`;
      })
      .join("");

    els.sidebar.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeMobileNavigation);
    });

    refreshIcons();
  }

  function updateSyncHeader(_state, user) {
    if (user) {
      els.syncDot.className = "sync-dot online";
      els.syncLabel.textContent = "Nuvem Ativa";
      els.loggedOutView.classList.add("hidden");
      els.loggedInView.classList.remove("hidden");
      els.userEmailDisplay.textContent = user.email;
    } else {
      els.syncDot.className = "sync-dot offline";
      els.syncLabel.textContent = "Local (Entrar)";
      els.loggedOutView.classList.remove("hidden");
      els.loggedInView.classList.add("hidden");
    }
    renderSidebar();
  }

  /* ------------------------------------------------------------------------
     Roteamento por Hash
     ------------------------------------------------------------------------ */
  function parseHash() {
    const raw = window.location.hash.replace(/^#/, "");
    const params = new URLSearchParams(raw);
    if (params.get("module")) {
      return {
        view: "module",
        module: params.get("module"),
        tab: params.get("tab") || "quiz",
      };
    }
    return {
      view: params.get("view") || "dashboard",
      module: null,
      tab: null,
    };
  }

  async function route() {
    if (!catalog) return;
    closeDrawer();
    closeMobileNavigation();
    renderSidebar();
    const r = parseHash();

    if (r.view === "module" && r.module) {
      await renderModuleWorkspace(r.module, r.tab);
    } else if (r.view === "mixed") {
      await renderMixedBuilder();
    } else if (r.view === "errors") {
      await renderErrorsNotebook();
    } else {
      await renderDashboard();
    }
  }

  /* ------------------------------------------------------------------------
     1. Visão Geral (Dashboard Jira-like + Ultrawide Split + Mobile Cards)
     ------------------------------------------------------------------------ */
  async function renderDashboard() {
    await loadAllModules();
    const st = window.StudyStore.getState();

    let totalQuestions = 0;
    let totalCards = 0;
    let dueCards = 0;
    let newCards = 0;
    let scheduledCards = 0;
    const rows = [];

    for (const subj of catalog.subjects) {
      for (const mod of subj.modules) {
        const data = moduleCache[mod.key];
        const qCount = data.questions.length;
        const cCount = data.flashcards.length;
        totalQuestions += qCount;
        totalCards += cCount;
        for (const fc of data.flashcards) {
          const fcState = st.flashcards[fc.id];
          if (!fcState) {
            newCards++;
            dueCards++;
          } else if (window.FSRS.isDue(fcState)) {
            dueCards++;
          } else {
            scheduledCards++;
          }
        }
        const meta = st.modules[mod.key] || {
          status: "todo",
          starred: false,
          last_score_pct: null,
          best_score_pct: null,
          attempts_count: 0,
        };
        rows.push({ subj, mod, qCount, cCount, meta });
      }
    }

    const attempts = st.attempts || [];
    const avgScore =
      attempts.length > 0
        ? (attempts.reduce((acc, a) => acc + Number(a.score_pct || 0), 0) / attempts.length).toFixed(1) + "%"
        : "—";
    const errCount = Object.values(st.mastery).filter((m) => m.needs_review).length;
    const doneMods = rows.filter((r) => r.meta.status === "done").length;

    const moduleChartHtml = window.StudyVisuals
      ? window.StudyVisuals.renderBarChart({
          title: "Domínio por Módulo (Melhor Nota)",
          subtitle: "Meta de aprovação ≥ 80%",
          unit: "%",
          targetLine: 80,
          items: rows.map(({ mod, meta }) => {
            const pct = meta.best_score_pct != null ? Math.round(meta.best_score_pct) : 0;
            const color =
              pct >= 80 ? "#1f845a" : pct >= 60 ? "#d97706" : pct > 0 ? "var(--brand-blue)" : "var(--border-strong)";
            return {
              label: mod.code,
              sub: meta.attempts_count ? `${meta.attempts_count}x` : "novo",
              value: pct,
              color,
            };
          }),
        })
      : "";

    let secondaryChartHtml = "";
    if (window.StudyVisuals) {
      if (attempts.length >= 2) {
        const recent = attempts.slice(0, 8).reverse();
        secondaryChartHtml = window.StudyVisuals.renderLineChart({
          title: "Evolução das Notas (Últimas Baterias)",
          subtitle: "Percentual de acerto por tentativa",
          yUnit: "%",
          yMax: 100,
          points: recent.map((a, i) => ({
            x: `#${i + 1}`,
            y: Math.round(Number(a.score_pct || 0)),
          })),
        });
      } else {
        const reviewedDue = Math.max(0, dueCards - newCards);
        secondaryChartHtml = window.StudyVisuals.renderBarChart({
          title: "Distribuição FSRS dos Flashcards",
          subtitle: `${totalCards} cartões no banco`,
          unit: "",
          items: [
            { label: "Novos", sub: "1ª revisão", value: newCards, color: "var(--brand-blue)" },
            { label: "Vencidos", sub: "revisar hoje", value: reviewedDue, color: "#d97706" },
            { label: "Agendados", sub: "futuro", value: scheduledCards, color: "#1f845a" },
          ],
        });
      }
    }

    const nextRecommended = rows.find((r) => r.meta.status !== "done") || rows[0];

    setWorkspaceHtml(`
      <div class="breadcrumbs">
        <i data-lucide="home"></i>
        <span>Estudos Hub</span>
        <i data-lucide="chevron-right"></i>
        <span>Painel Geral</span>
      </div>

      <div class="workspace-header">
        <div class="workspace-title-row">
          <h1>Painel de Progresso e Retenção</h1>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${
            errCount > 0
              ? `<a href="#view=errors" class="btn btn-danger-subtle">
                  <i data-lucide="target"></i>
                  <span>Revisar ${errCount} Erro(s)</span>
                 </a>`
              : nextRecommended
              ? `<a href="#module=${encodeURIComponent(nextRecommended.mod.key)}&tab=quiz" class="btn btn-subtle">
                  <i data-lucide="play-circle"></i>
                  <span>Continuar ${escapeHtml(nextRecommended.mod.code)}</span>
                 </a>`
              : ""
          }
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Média Geral</div>
            <div class="kpi-val tabular">${avgScore}</div>
            <div class="muted-xs tabular">${attempts.length} bateria(s) concluída(s)</div>
          </div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Questões</div>
            <div class="kpi-val tabular">${totalQuestions}</div>
            <div class="muted-xs tabular">${errCount} pendente(s) no caderno de erros</div>
          </div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Flashcards Hoje</div>
            <div class="kpi-val tabular">${dueCards} <span class="muted-xs">/ ${totalCards}</span></div>
            <div class="muted-xs">Repetição espaçada FSRS</div>
          </div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Módulos Dominados</div>
            <div class="kpi-val tabular">${doneMods} <span class="muted-xs">/ ${rows.length}</span></div>
            <div class="muted-xs">Meta de aprovação ≥ 8.0 / 10</div>
          </div>
        </div>
      </div>

      <div class="dashboard-charts-grid">
        ${moduleChartHtml}
        ${secondaryChartHtml}
      </div>

      <div class="dashboard-ultrawide-split">
        <div>
          <h3 style="margin: 6px 0 12px; display:flex; align-items:center; gap:8px;">
            <i data-lucide="folder-kanban" style="color:var(--brand-blue);"></i>
            <span>Módulos por Matéria</span>
          </h3>

          <!-- Desktop & Ultrawide Jira Table -->
          <div class="jira-table-wrap desktop-modules-table">
            <table class="jira-table">
              <thead>
                <tr>
                  <th style="width:40px;">Fav</th>
                  <th>Chave</th>
                  <th>Matéria / Submatéria</th>
                  <th>Status</th>
                  <th>Itens</th>
                  <th>Nota</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(({ subj, mod, qCount, cCount, meta }) => {
                    const bestPct = meta.best_score_pct != null ? Math.round(meta.best_score_pct) : 0;
                    const barCls = bestPct >= 80 ? "high" : bestPct >= 60 ? "mid" : "";
                    const scoreTxt =
                      meta.last_score_pct != null
                        ? `<div><strong>${(meta.last_score_pct / 10).toFixed(1)}/10</strong> <span class="muted-xs">(máx ${(meta.best_score_pct / 10).toFixed(1)})</span></div>
                           <div class="progress-mini-wrap"><div class="progress-mini-bar ${barCls}" style="width:${bestPct}%"></div></div>`
                        : `<span class="muted-xs">Sem nota</span>`;
                    return `
                    <tr data-goto-mod="${escapeHtml(mod.key)}">
                      <td data-stop-row="1">
                        <button class="star-btn ${meta.starred ? "starred" : ""}" data-star-mod="${escapeHtml(mod.key)}" title="Favoritar">
                          <i data-lucide="star"></i>
                        </button>
                      </td>
                      <td class="col-nowrap"><span class="issue-key">${escapeHtml(mod.code)}</span></td>
                      <td>
                        <div style="font-weight:600;">${escapeHtml(mod.title)}</div>
                        <div class="muted-xs">${escapeHtml(subj.title)}</div>
                      </td>
                      <td data-stop-row="1" class="col-nowrap">
                        <select class="status-select" data-status-mod="${escapeHtml(mod.key)}">
                          <option value="todo" ${meta.status === "todo" ? "selected" : ""}>TO DO</option>
                          <option value="in_progress" ${meta.status === "in_progress" ? "selected" : ""}>IN PROGRESS</option>
                          <option value="review" ${meta.status === "review" ? "selected" : ""}>REVISAR</option>
                          <option value="done" ${meta.status === "done" ? "selected" : ""}>DOMINADO</option>
                        </select>
                      </td>
                      <td class="muted-xs col-nowrap tabular">${qCount} Q • ${cCount} FC</td>
                      <td class="col-nowrap tabular">${scoreTxt}</td>
                      <td data-stop-row="1" class="col-nowrap">
                        <a href="#module=${encodeURIComponent(mod.key)}&tab=quiz" class="btn btn-primary btn-sm">
                          <i data-lucide="file-question"></i>
                          <span>Quiz</span>
                        </a>
                        <a href="#module=${encodeURIComponent(mod.key)}&tab=flashcards" class="btn btn-subtle btn-sm">
                          <i data-lucide="layers"></i>
                          <span>Cards</span>
                        </a>
                      </td>
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>

          <!-- Mobile Touch Cards (<860px) -->
          <div class="mobile-modules-list">
            ${rows
              .map(({ subj, mod, qCount, cCount, meta }) => {
                const scoreTxt =
                  meta.last_score_pct != null
                    ? `Nota: <strong>${(meta.last_score_pct / 10).toFixed(1)}/10</strong> (máx ${(meta.best_score_pct / 10).toFixed(1)})`
                    : "Ainda não avaliado";
                return `
                <div class="m-mod-card">
                  <div class="m-mod-top">
                    <div>
                      <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
                        <span class="issue-key">${escapeHtml(mod.code)}</span>
                        ${statusLozenge(meta.status)}
                      </div>
                      <div style="font-weight:700;font-size:15px;">${escapeHtml(mod.title)}</div>
                      <div class="muted-xs">${escapeHtml(subj.title)} • ${qCount} questões • ${cCount} cards</div>
                    </div>
                    <button class="star-btn ${meta.starred ? "starred" : ""}" data-star-mod="${escapeHtml(mod.key)}" aria-label="Favoritar">
                      <i data-lucide="star"></i>
                    </button>
                  </div>
                  <div class="muted-xs">${scoreTxt}</div>
                  <div class="m-mod-actions">
                    <a href="#module=${encodeURIComponent(mod.key)}&tab=quiz" class="btn btn-primary">
                      <i data-lucide="file-question"></i>
                      <span>Questionário</span>
                    </a>
                    <a href="#module=${encodeURIComponent(mod.key)}&tab=flashcards" class="btn btn-subtle">
                      <i data-lucide="layers"></i>
                      <span>Flashcards</span>
                    </a>
                  </div>
                </div>`;
              })
              .join("")}
          </div>
        </div>

        <div>
          <h3 style="margin: 6px 0 12px; display:flex; align-items:center; gap:8px;">
            <i data-lucide="history" style="color:var(--brand-blue);"></i>
            <span>Últimas Baterias Realizadas</span>
          </h3>
          ${
            attempts.length === 0
              ? `<div class="empty-state-box">
                  <div style="font-weight:600;margin-bottom:4px;">Nenhuma tentativa registrada ainda</div>
                  <div class="muted-xs">Abra qualquer módulo ao lado e clique em Quiz para registrar sua primeira nota!</div>
                 </div>`
              : `<div class="jira-table-wrap">
                  <table class="jira-table">
                    <thead>
                      <tr>
                        <th>Data</th>
                        <th>Módulo</th>
                        <th>Nota Final</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${attempts
                        .slice(0, 10)
                        .map((a) => {
                          const d = new Date(a.created_at).toLocaleString("pt-BR", {
                            day: "2-digit",
                            month: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                          });
                          const nota10 = (a.score_pct / 10).toFixed(1);
                          const cls =
                            a.score_pct >= 80 ? "lozenge-done" : a.score_pct >= 60 ? "lozenge-rev" : "lozenge-err";
                          return `
                          <tr>
                            <td class="muted-xs" style="white-space:nowrap;">${d}</td>
                            <td>
                              <div style="font-weight:600;">${escapeHtml(formatQuizKeyLabel(a.quiz_key))}</div>
                              <div class="muted-xs">${a.correct_count}/${a.total_questions} em ${a.duration_sec}s</div>
                            </td>
                            <td><span class="lozenge ${cls}">${nota10} / 10</span></td>
                          </tr>`;
                        })
                        .join("")}
                    </tbody>
                  </table>
                 </div>`
          }
        </div>
      </div>
    `);

    els.mainContent.querySelectorAll("[data-goto-mod]").forEach((tr) => {
      tr.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-row]")) return;
        window.location.hash = `module=${encodeURIComponent(tr.dataset.gotoMod)}&tab=quiz`;
      });
    });
    els.mainContent.querySelectorAll("[data-star-mod]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const k = btn.dataset.starMod;
        const cur = window.StudyStore.getState().modules[k]?.starred || false;
        await window.StudyStore.updateModuleMeta(k, { starred: !cur });
        renderDashboard();
      });
    });
    els.mainContent.querySelectorAll("[data-status-mod]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        await window.StudyStore.updateModuleMeta(sel.dataset.statusMod, { status: sel.value });
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Workspace de Submatéria
     ------------------------------------------------------------------------ */
  async function renderModuleWorkspace(moduleKey, activeTab) {
    const data = await getModuleData(moduleKey);
    const st = window.StudyStore.getState();
    const meta = st.modules[moduleKey] || {
      status: "todo",
      starred: false,
      last_score_pct: null,
      best_score_pct: null,
      attempts_count: 0,
    };

    const wrongIds = new Set(
      data.questions.filter((q) => st.mastery[q.id]?.needs_review).map((q) => q.id)
    );
    const dueCount = data.flashcards.filter((fc) => window.FSRS.isDue(st.flashcards[fc.id])).length;

    setWorkspaceHtml(`
      <div class="workspace-sticky-head">
        <div class="breadcrumbs">
          <a href="#view=dashboard" style="color:inherit;text-decoration:none;">Matérias</a>
          <i data-lucide="chevron-right"></i>
          <span>${escapeHtml(data.subject)}</span>
          <i data-lucide="chevron-right"></i>
          <span class="issue-key">${escapeHtml(data.code)}</span>
        </div>

        <div class="workspace-header">
          <div class="workspace-title-row">
            <button id="modStarBtn" class="star-btn ${meta.starred ? "starred" : ""}" title="Favoritar módulo">
              <i data-lucide="star"></i>
            </button>
            <h1>${escapeHtml(data.title)}</h1>
            <span id="modStatusWrap">${statusLozenge(meta.status)}</span>
          </div>
          <div id="modMetaSummary" class="muted-xs tabular">
            ${
              meta.last_score_pct != null
                ? `Última nota: <strong>${(meta.last_score_pct / 10).toFixed(1)}/10</strong> • Recorde: <strong>${(meta.best_score_pct / 10).toFixed(1)}/10</strong> (${meta.attempts_count}x)`
                : "Sem tentativas registradas"
            }
          </div>
        </div>

        <div class="jira-tabs">
          <button class="jira-tab ${activeTab === "quiz" ? "active" : ""}" data-tab="quiz">
            <i data-lucide="file-question"></i>
            <span>Questionário & Nota (${data.questions.length})</span>
          </button>
          <button class="jira-tab ${activeTab === "flashcards" ? "active" : ""}" data-tab="flashcards">
            <i data-lucide="layers"></i>
            <span>Flashcards FSRS (${dueCount} hoje / ${data.flashcards.length})</span>
          </button>
          <button class="jira-tab ${activeTab === "list" ? "active" : ""}" data-tab="list">
            <i data-lucide="table-2"></i>
            <span id="tabListLabel">Mapa de Questões (${wrongIds.size} em revisão)</span>
          </button>
        </div>
      </div>

      <div id="moduleTabBody"></div>
    `);

    document.getElementById("modStarBtn").addEventListener("click", async () => {
      await window.StudyStore.updateModuleMeta(moduleKey, { starred: !meta.starred });
      renderModuleWorkspace(moduleKey, activeTab);
    });

    els.mainContent.querySelectorAll(".jira-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.hash = `module=${encodeURIComponent(moduleKey)}&tab=${btn.dataset.tab}`;
      });
    });

    const container = document.getElementById("moduleTabBody");
    if (activeTab === "flashcards") {
      initFlashcardView(container, moduleKey, data.flashcards);
    } else if (activeTab === "list") {
      renderQuestionsJiraTable(container, data.questions);
    } else {
      initQuestionnaireView(container, {
        quizKey: moduleKey,
        title: data.title,
        allQuestions: data.questions.map((q) => Object.assign({}, q, { module_key: moduleKey })),
        defaultMode: "module",
        onSubmitted: () => {
          const latest = window.StudyStore.getState();
          const m = latest.modules[moduleKey];
          const wCount = data.questions.filter((q) => latest.mastery[q.id]?.needs_review).length;
          const sw = document.getElementById("modStatusWrap");
          const ms = document.getElementById("modMetaSummary");
          const tl = document.getElementById("tabListLabel");
          if (sw && m) sw.innerHTML = statusLozenge(m.status);
          if (ms && m && m.last_score_pct != null) {
            ms.innerHTML = `Última nota: <strong>${(m.last_score_pct / 10).toFixed(1)}/10</strong> • Recorde: <strong>${(m.best_score_pct / 10).toFixed(1)}/10</strong> (${m.attempts_count}x)`;
          }
          if (tl) tl.textContent = `Mapa de Questões (${wCount} em revisão)`;
        },
      });
    }
  }

  function isMultiQuestion(q) {
    return q.type === "multi" || Array.isArray(q.answerIndices);
  }

  function getExpectedIndices(q) {
    if (isMultiQuestion(q)) {
      return (q.answerIndices || []).slice().sort((a, b) => a - b);
    }
    return [q.answerIndex];
  }

  function isQuestionCorrect(q, chosen) {
    const exp = getExpectedIndices(q);
    if (isMultiQuestion(q)) {
      if (!Array.isArray(chosen) || chosen.length !== exp.length) return false;
      return exp.every((idx) => chosen.includes(idx));
    }
    return chosen === q.answerIndex;
  }

  function shuffleQuestionOptions(q) {
    if (q.keepOptionOrder) {
      return Object.assign({}, q);
    }
    if (isMultiQuestion(q)) {
      const expSet = new Set(q.answerIndices || []);
      const indexed = q.options.map((text, idx) => ({ text, isCorrect: expSet.has(idx) }));
      const mixed = shuffleArray(indexed);
      const newIndices = [];
      mixed.forEach((x, idx) => {
        if (x.isCorrect) newIndices.push(idx);
      });
      return Object.assign({}, q, {
        options: mixed.map((x) => x.text),
        answerIndices: newIndices,
      });
    }
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answerIndex }));
    const mixed = shuffleArray(indexed);
    return Object.assign({}, q, {
      options: mixed.map((x) => x.text),
      answerIndex: mixed.findIndex((x) => x.isCorrect),
    });
  }

  /* ------------------------------------------------------------------------
     Motor de Questionário / Simulado com Nota Final + Drawer Lateral
     ------------------------------------------------------------------------ */
  function initQuestionnaireView(container, { quizKey, title, allQuestions, defaultMode, onSubmitted }) {
    const st = window.StudyStore.getState();
    const wrongPool = allQuestions.filter((q) => st.mastery[q.id]?.needs_review);
    const cacheKey = defaultMode === "module" ? quizKey : null;

    if (cacheKey && quizSessionCache[cacheKey]) {
      activeQuizSession = quizSessionCache[cacheKey];
    } else {
      activeQuizSession = {
        quizKey,
        title,
        allQuestions,
        filterMode: defaultMode === "errors_only" ? "errors_only" : "all",
        shuffled: false,
        questions:
          defaultMode === "errors_only" && wrongPool.length > 0
            ? wrongPool.map(shuffleQuestionOptions)
            : allQuestions.map(shuffleQuestionOptions),
        selections: {},
        confirmingBlank: false,
        submitted: false,
        startedAt: Date.now(),
        result: null,
      };
      if (cacheKey) quizSessionCache[cacheKey] = activeQuizSession;
    }

    function rebuildPool() {
      const latestMastery = window.StudyStore.getState().mastery;
      let pool =
        activeQuizSession.filterMode === "errors_only"
          ? allQuestions.filter((q) => latestMastery[q.id]?.needs_review)
          : allQuestions.slice();
      if (activeQuizSession.shuffled) {
        pool = shuffleArray(pool);
      }
      pool = pool.map(shuffleQuestionOptions);
      activeQuizSession.questions = pool;
      activeQuizSession.selections = {};
      activeQuizSession.confirmingBlank = false;
      activeQuizSession.submitted = false;
      activeQuizSession.result = null;
      activeQuizSession.startedAt = Date.now();
      drawQuiz();
    }

    function drawQuiz() {
      const latestMastery = window.StudyStore.getState().mastery;
      const curWrongCount = allQuestions.filter((q) => latestMastery[q.id]?.needs_review).length;
      const qs = activeQuizSession.questions;
      const answeredCount = Object.keys(activeQuizSession.selections).length;

      let scoreBannerHtml = "";
      if (activeQuizSession.submitted && activeQuizSession.result) {
        const r = activeQuizSession.result;
        const nota10 = (r.score_pct / 10).toFixed(1);
        scoreBannerHtml = `
          <div class="score-banner">
            <div>
              <div class="score-big tabular">Nota: ${nota10} / 10 <span style="font-size:18px;">(${r.score_pct}%)</span></div>
              <div class="muted-text tabular">Acertos: <strong>${r.correct_count} de ${r.total_questions}</strong> em ${r.duration_sec}s. Toque em qualquer questão para inspecionar o diagnóstico completo.</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${
                r.correct_count < r.total_questions
                  ? `<button id="btnRetryWrongNow" class="btn btn-danger-subtle">
                      <i data-lucide="target"></i>
                      <span>Refazer só as que errei</span>
                     </button>`
                  : ""
              }
              <button id="btnResetQuiz" class="btn btn-primary">
                <i data-lucide="rotate-ccw"></i>
                <span>Nova Tentativa</span>
              </button>
            </div>
          </div>`;
      }

      container.innerHTML = `
        <div class="toolbar-row quiz-toolbar">
          <div class="filter-pills">
            <button class="pill-btn ${activeQuizSession.filterMode === "all" ? "active" : ""}" id="pillAll">
              <i data-lucide="list-checks"></i>
              <span>Todas (${allQuestions.length})</span>
            </button>
            <button class="pill-btn ${activeQuizSession.filterMode === "errors_only" ? "active" : ""}" id="pillErrors" ${curWrongCount === 0 ? "disabled" : ""}>
              <i data-lucide="alert-circle"></i>
              <span>Só as que errei (${curWrongCount})</span>
            </button>
            <button class="pill-btn ${activeQuizSession.shuffled ? "active" : ""}" id="pillShuffle">
              <i data-lucide="shuffle"></i>
              <span>Embaralhar</span>
            </button>
          </div>
          <div class="muted-xs">
            ${
              activeQuizSession.submitted && activeQuizSession.result
                ? `Avaliado • <strong>${activeQuizSession.result.correct_count} / ${activeQuizSession.result.total_questions}</strong> acerto(s)`
                : `Progresso: <strong>${answeredCount} / ${qs.length}</strong> respondida(s)`
            }
          </div>
        </div>

        ${scoreBannerHtml}

        <div class="questions-stack">
          ${
            qs.length === 0
              ? `<div class="empty-state-box">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <i data-lucide="check-circle-2" class="ok-ico"></i>
                    <span>Nenhuma questão pendente neste filtro! Todas estão dominadas.</span>
                  </div>
                 </div>`
              : qs
                  .map((q, idx) => {
                    const isMulti = isMultiQuestion(q);
                    const chosen = activeQuizSession.selections[q.id];
                    const isSub = activeQuizSession.submitted;
                    const isCorrect = isSub && isQuestionCorrect(q, chosen);
                    const cardCls = isSub ? (isCorrect ? "graded-correct" : "graded-wrong") : "";
                    const expSet = new Set(getExpectedIndices(q));
                    const chosenSet = new Set(Array.isArray(chosen) ? chosen : chosen != null ? [chosen] : []);
                    const suppressCatPill =
                      q.interleaving && (q.category || "").trim().toLowerCase() === "interleaving";

                    const typePill = isMulti
                      ? `<span class="lozenge lozenge-todo"><i data-lucide="check-square"></i> MÚLTIPLA SELEÇÃO</span>`
                      : q.type === "assertion_reason"
                      ? `<span class="lozenge lozenge-todo"><i data-lucide="scale"></i> ASSERÇÃO–RAZÃO</span>`
                      : "";

                    const scenarioHtml = q.scenario
                      ? `<div class="case-box">
                          <div class="case-box-label"><i data-lucide="briefcase" style="width:13px;height:13px;"></i><span>Cenário / Estudo de Caso</span></div>
                          ${renderRichText(q.scenario)}
                         </div>`
                      : "";

                    const visualHtml = renderVisualSafe(q.visual);

                    const assertionsHtml =
                      q.assertions && q.assertions.first && q.assertions.second
                        ? `<div class="assertion-box">
                            <div class="assertion-item">
                              <span class="assertion-num">I</span>
                              <div>${renderRichText(q.assertions.first)}</div>
                            </div>
                            <div class="assertion-because">PORQUE</div>
                            <div class="assertion-item">
                              <span class="assertion-num">II</span>
                              <div>${renderRichText(q.assertions.second)}</div>
                            </div>
                           </div>`
                        : "";

                    const multiBanner = isMulti
                      ? `<div class="multi-hint-banner"><i data-lucide="list-checks"></i><span>Marque TODAS as alternativas verdadeiras (acerto integral)</span></div>`
                      : "";

                    return `
                    <div class="question-card ${cardCls}" id="qcard-${escapeHtml(q.id)}">
                      <div class="q-meta">
                        <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;">
                          <span class="issue-key">${escapeHtml(q.code || `Q-${idx + 1}`)}</span>
                          ${
                            !suppressCatPill
                              ? `<span class="lozenge lozenge-prog">${escapeHtml(q.category || "Conceitual")}</span>`
                              : ""
                          }
                          ${typePill}
                          ${
                            q.interleaving
                              ? `<span class="lozenge lozenge-rev"><i data-lucide="git-merge"></i> INTERLEAVING</span>`
                              : ""
                          }
                          ${
                            isSub && chosen === undefined
                              ? `<span class="lozenge lozenge-todo">EM BRANCO</span>`
                              : ""
                          }
                        </div>
                        ${
                          isSub
                            ? `<button class="btn btn-subtle btn-sm" data-inspect-q="${escapeHtml(q.id)}">
                                <i data-lucide="${isCorrect ? "check-circle-2" : "info"}"></i>
                                <span>${isCorrect ? "Ver Explicação" : "Abrir Diagnóstico"}</span>
                               </button>`
                            : chosen !== undefined
                            ? `<button type="button" class="btn-link-clear" data-clear-q="${escapeHtml(q.id)}" title="Desmarcar e deixar em branco">
                                <i data-lucide="x"></i>
                                <span>Limpar</span>
                               </button>`
                            : ""
                        }
                      </div>
                      ${scenarioHtml}
                      <div class="q-prompt">${idx + 1}. ${escapeHtml(q.question)}</div>
                      ${visualHtml}
                      ${assertionsHtml}
                      ${multiBanner}
                      <div class="options-list" role="${isMulti ? "group" : "radiogroup"}">
                        ${q.options
                          .map((opt, oIdx) => {
                            const isSelected = chosenSet.has(oIdx);
                            const isExp = expSet.has(oIdx);
                            let rowCls = "";
                            let tagHtml = "";
                            if (!isSub && isSelected) rowCls = "selected";
                            if (isSub) {
                              if (isExp && isSelected) {
                                rowCls = "correct-answer";
                                tagHtml = `<span class="option-tag option-tag-ok">CORRETA</span>`;
                              } else if (isExp && !isSelected) {
                                rowCls = isMulti ? "missed-answer" : "correct-answer";
                                tagHtml = isMulti
                                  ? `<span class="option-tag option-tag-missed">FALTOU MARCAR</span>`
                                  : `<span class="option-tag option-tag-ok">GABARITO</span>`;
                              } else if (!isExp && isSelected) {
                                rowCls = "wrong-choice";
                                tagHtml = `<span class="option-tag option-tag-err">SUA ESCOLHA</span>`;
                              }
                            }
                            const letter = String.fromCharCode(65 + oIdx);
                            const indicator = isMulti
                              ? `<span class="option-check"><i data-lucide="check"></i></span>`
                              : `<span class="option-letter">${letter}</span>`;
                            return `
                              <div class="option-row ${rowCls}" role="${isMulti ? "checkbox" : "radio"}" aria-checked="${isSelected ? "true" : "false"}" tabindex="0" ${!isSub && isSelected ? 'title="Clique novamente para desmarcar"' : ""} data-qid="${escapeHtml(q.id)}" data-oidx="${oIdx}">
                                ${indicator}
                                <span>${escapeHtml(opt)}</span>
                                ${tagHtml}
                              </div>`;
                          })
                          .join("")}
                      </div>
                    </div>`;
                  })
                  .join("")
          }
        </div>

        ${
          !activeQuizSession.submitted && qs.length > 0
            ? activeQuizSession.confirmingBlank
              ? `
          <div class="submit-bar">
            <span class="muted-text" style="display:flex;align-items:center;gap:8px;">
              <i data-lucide="alert-circle" style="color:var(--loz-rev-fg);"></i>
              <span><strong>${qs.length - answeredCount} em branco</strong> (entram no Caderno de Erros sem viés de chute). Finalizar agora?</span>
            </span>
            <div class="submit-bar-actions">
              <button type="button" id="btnCancelSubmitQuiz" class="btn btn-subtle">
                <span>Voltar</span>
              </button>
              <button type="button" id="btnConfirmSubmitQuiz" class="btn btn-primary">
                <i data-lucide="check-check"></i>
                <span>Confirmar e Ver Nota</span>
              </button>
            </div>
          </div>`
              : `
          <div class="submit-bar">
            <span class="muted-text submit-bar-note">
              <i data-lucide="shield-alert" style="color:var(--brand-blue);"></i>
              <span>O gabarito permanece oculto até finalizar para garantir Active Recall real.</span>
            </span>
            <div class="submit-bar-actions">
              <span class="muted-xs tabular"><strong>${answeredCount}/${qs.length}</strong> respondidas</span>
              <button type="button" id="btnSubmitQuiz" class="btn btn-primary">
                <i data-lucide="check-check"></i>
                <span>Finalizar e Calcular Nota</span>
              </button>
            </div>
          </div>`
            : ""
        }
      `;

      refreshIcons();

      document.getElementById("pillAll")?.addEventListener("click", () => {
        activeQuizSession.filterMode = "all";
        rebuildPool();
      });
      document.getElementById("pillErrors")?.addEventListener("click", () => {
        if (curWrongCount === 0) return;
        activeQuizSession.filterMode = "errors_only";
        rebuildPool();
      });
      document.getElementById("pillShuffle")?.addEventListener("click", () => {
        activeQuizSession.shuffled = !activeQuizSession.shuffled;
        rebuildPool();
      });

      function handleOptionActivate(row) {
        const qObj = qs.find((x) => x.id === row.dataset.qid);
        if (!qObj) return;
        if (activeQuizSession.submitted) {
          openQuestionDrawer(qObj, activeQuizSession.selections[qObj.id], true);
          return;
        }
        activeQuizSession.confirmingBlank = false;
        const oIdx = Number(row.dataset.oidx);
        if (isMultiQuestion(qObj)) {
          const cur = Array.isArray(activeQuizSession.selections[qObj.id])
            ? activeQuizSession.selections[qObj.id].slice()
            : [];
          const pos = cur.indexOf(oIdx);
          if (pos >= 0) cur.splice(pos, 1);
          else cur.push(oIdx);
          cur.sort((a, b) => a - b);
          if (cur.length === 0) delete activeQuizSession.selections[qObj.id];
          else activeQuizSession.selections[qObj.id] = cur;
        } else {
          if (activeQuizSession.selections[qObj.id] === oIdx) {
            delete activeQuizSession.selections[qObj.id];
          } else {
            activeQuizSession.selections[qObj.id] = oIdx;
          }
        }
        drawQuiz();
      }

      container.querySelectorAll("[data-clear-q]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (activeQuizSession.submitted) return;
          activeQuizSession.confirmingBlank = false;
          delete activeQuizSession.selections[btn.dataset.clearQ];
          drawQuiz();
        });
      });

      container.querySelectorAll(".option-row").forEach((row) => {
        row.addEventListener("click", () => handleOptionActivate(row));
        row.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOptionActivate(row);
          }
        });
      });

      container.querySelectorAll("[data-inspect-q]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qObj = qs.find((x) => x.id === btn.dataset.inspectQ);
          if (qObj) openQuestionDrawer(qObj, activeQuizSession.selections[qObj.id], true);
        });
      });

      async function finalizeQuizNow() {
        if (activeQuizSession.submitted) return;
        activeQuizSession.confirmingBlank = false;

        const durSec = Math.max(1, Math.round((Date.now() - activeQuizSession.startedAt) / 1000));
        let correct = 0;
        const detailed = qs.map((q) => {
          const chosen = activeQuizSession.selections[q.id];
          const isOk = isQuestionCorrect(q, chosen);
          if (isOk) correct++;
          return {
            question_id: q.id,
            module_key: q.module_key,
            chosen_index: isMultiQuestion(q) ? (Array.isArray(chosen) ? chosen.join(",") : "") : chosen ?? -1,
            correct_index: isMultiQuestion(q) ? getExpectedIndices(q).join(",") : q.answerIndex,
            is_correct: isOk,
          };
        });

        const mode =
          defaultMode === "mixed"
            ? "mixed"
            : activeQuizSession.filterMode === "errors_only"
            ? "errors_only"
            : "module";

        const attempt = await window.StudyStore.recordQuizAttempt({
          quizKey,
          mode,
          total: qs.length,
          correct,
          durationSec: durSec,
          detailedAnswers: detailed,
        });

        activeQuizSession.submitted = true;
        activeQuizSession.result = attempt;
        drawQuiz();
        renderSidebar();
        if (typeof onSubmitted === "function") onSubmitted();

        requestAnimationFrame(() => {
          const banner = container.querySelector(".score-banner");
          if (defaultMode === "mixed" && banner) {
            banner.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });

        const firstWrong = qs.find((q) => !isQuestionCorrect(q, activeQuizSession.selections[q.id]));
        if (firstWrong && !isDrawerOverlayViewport()) {
          openQuestionDrawer(firstWrong, activeQuizSession.selections[firstWrong.id], true);
        }
      }

      document.getElementById("btnSubmitQuiz")?.addEventListener("click", () => {
        if (activeQuizSession.submitted) return;
        const answeredNow = Object.keys(activeQuizSession.selections).length;
        if (answeredNow < qs.length) {
          activeQuizSession.confirmingBlank = true;
          drawQuiz();
          return;
        }
        finalizeQuizNow();
      });

      document.getElementById("btnCancelSubmitQuiz")?.addEventListener("click", () => {
        activeQuizSession.confirmingBlank = false;
        drawQuiz();
      });

      document.getElementById("btnConfirmSubmitQuiz")?.addEventListener("click", () => {
        finalizeQuizNow();
      });

      document.getElementById("btnRetryWrongNow")?.addEventListener("click", () => {
        activeQuizSession.filterMode = "errors_only";
        rebuildPool();
      });

      document.getElementById("btnResetQuiz")?.addEventListener("click", () => {
        rebuildPool();
      });
    }

    drawQuiz();
  }

  /* ------------------------------------------------------------------------
     Drawer Lateral Direito / Overlay (<1360px) / Bottom Sheet Mobile
     ------------------------------------------------------------------------ */
  function openQuestionDrawer(q, chosenVal, isSession = false) {
    const mast = window.StudyStore.getState().mastery[q.id];
    els.drawerKey.textContent = q.code || q.id;

    if (mast) {
      els.drawerStatusPill.className = mast.needs_review ? "lozenge lozenge-rev" : "lozenge lozenge-done";
      els.drawerStatusPill.textContent = mast.needs_review ? "REVISAR" : "DOMINADA";
    } else {
      els.drawerStatusPill.className = "lozenge lozenge-todo";
      els.drawerStatusPill.textContent = "NOVA";
    }

    const fromActiveSession = isSession || chosenVal !== undefined;
    const isMulti = isMultiQuestion(q);
    const expIndices = getExpectedIndices(q);

    const correctHtml = expIndices
      .map((idx) => {
        const prefix = fromActiveSession && !isMulti ? `${String.fromCharCode(65 + idx)}) ` : isMulti ? "• " : "";
        return `<div style="margin-bottom:4px;">${prefix}${escapeHtml(q.options[idx])}</div>`;
      })
      .join("");

    let chosenHtml = "";
    if (fromActiveSession) {
      if (isMulti) {
        chosenHtml =
          Array.isArray(chosenVal) && chosenVal.length > 0
            ? chosenVal.map((i) => `<div>• ${escapeHtml(q.options[i])}</div>`).join("")
            : "Deixada em branco (sem chute)";
      } else {
        chosenHtml =
          chosenVal != null && chosenVal >= 0
            ? `${String.fromCharCode(65 + chosenVal)}) ${escapeHtml(q.options[chosenVal])}`
            : "Deixada em branco (sem chute)";
      }
    }

    const drawerVisualHtml = renderVisualSafe(q.explanationVisual || q.visual);

    els.drawerBody.innerHTML = `
      <div style="font-size:15px;font-weight:700;line-height:1.5;margin-bottom:14px;">
        ${escapeHtml(q.question)}
      </div>

      <div style="margin-bottom:12px;">
        <div class="muted-xs" style="display:flex;align-items:center;gap:5px;font-weight:700;">
          <i data-lucide="check-circle-2" style="width:14px;height:14px;color:var(--loz-done-fg);"></i>
          <span>${isMulti ? "ALTERNATIVAS CORRETAS" : "RESPOSTA CORRETA"}</span>
        </div>
        <div style="margin-top:5px;padding:10px 12px;border-radius:7px;background:var(--loz-done-bg);color:var(--loz-done-fg);font-weight:600;font-size:13.5px;">
          ${correctHtml}
        </div>
      </div>

      ${
        fromActiveSession
          ? `
        <div style="margin-bottom:12px;">
          <div class="muted-xs" style="font-weight:700;">SUA MARCAÇÃO</div>
          <div style="margin-top:4px;font-size:13.5px;">${chosenHtml}</div>
        </div>`
          : ""
      }

      <div class="explanation-box">
        <div style="font-weight:700;margin-bottom:6px;display:flex;align-items:center;gap:6px;">
          <i data-lucide="lightbulb" style="color:var(--brand-blue);"></i>
          <span>Raciocínio & Explicação Científica</span>
        </div>
        <div style="font-size:13.5px;line-height:1.6;">${renderRichText(q.explanation)}</div>
      </div>

      ${drawerVisualHtml}

      ${
        q.concept
          ? `
        <div style="margin-top:16px;">
          <span class="muted-xs" style="font-weight:700;">CONCEITO ATÔMICO NO OBSIDIAN</span>
          <div style="margin-top:6px;">
            <span class="concept-pill">
              <i data-lucide="atom"></i>
              <span>${escapeHtml(q.concept)}</span>
            </span>
          </div>
        </div>`
          : ""
      }

      ${
        mast
          ? `
        <div style="margin-top:18px;padding-top:12px;border-top:1px solid var(--border);display:flex;align-items:center;gap:6px;" class="muted-xs">
          <i data-lucide="bar-chart-3" style="width:14px;height:14px;"></i>
          <span>Histórico nesta questão: respondida <strong>${mast.times_answered}x</strong> • erros: <strong>${mast.times_wrong}x</strong>.</span>
        </div>`
          : ""
      }
    `;
    els.detailDrawer.classList.remove("hidden");
    syncMobileOverlay();
    refreshIcons();
  }

  function closeDrawer() {
    els.detailDrawer.classList.add("hidden");
    syncMobileOverlay();
  }

  /* ------------------------------------------------------------------------
     Aba de Flashcards FSRS Interativos
     ------------------------------------------------------------------------ */
  function initFlashcardView(container, moduleKey, cards) {
    const st = window.StudyStore.getState();
    const dueCards = cards.filter((c) => window.FSRS.isDue(st.flashcards[c.id]));

    activeFcSession = {
      mode: dueCards.length > 0 ? "due" : "all",
      queue: (dueCards.length > 0 ? dueCards : cards).slice(),
      index: 0,
      flipped: false,
    };

    function drawFc() {
      const q = activeFcSession.queue;
      const curCard = q[activeFcSession.index];
      const curFsrs = curCard ? window.StudyStore.getState().flashcards[curCard.id] : null;
      const labels = curCard ? window.FSRS.previewLabels(curFsrs) : null;
      const dueNowCount = cards.filter((c) => window.FSRS.isDue(window.StudyStore.getState().flashcards[c.id])).length;

      container.innerHTML = `
        <div class="toolbar-row fc-toolbar">
          <div class="filter-pills">
            <button class="pill-btn ${activeFcSession.mode === "due" ? "active" : ""}" id="fcModeDue">
              <i data-lucide="calendar-clock"></i>
              <span>Pendentes Hoje (${dueNowCount})</span>
            </button>
            <button class="pill-btn ${activeFcSession.mode === "all" ? "active" : ""}" id="fcModeAll">
              <i data-lucide="layers"></i>
              <span>Praticar Todos (${cards.length})</span>
            </button>
          </div>
          <div class="muted-xs">
            ${q.length > 0 ? `Cartão <strong>${Math.min(activeFcSession.index + 1, q.length)} de ${q.length}</strong>` : ""}
          </div>
        </div>

        ${
          !curCard
            ? `
            <div class="empty-state-box fc-done-box">
              <i data-lucide="party-popper"></i>
              <h3>Sessão de Flashcards Concluída!</h3>
              <p class="muted-text">Todos os cartões desta fila foram revisados e agendados pelo algoritmo FSRS.</p>
              <button id="fcRestartAll" class="btn btn-primary">
                <i data-lucide="rotate-ccw"></i>
                <span>Revisar Baralho Completo</span>
              </button>
            </div>`
            : `
            <div class="fc-container">
              <div class="fc-card" id="fcFlipBox">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                    <span class="issue-key">${escapeHtml(curCard.id.toUpperCase())}</span>
                    <span class="lozenge lozenge-prog">${escapeHtml(curCard.tag || "Conceito Atômico")}</span>
                  </div>
                  <div class="fc-front">${renderRichText(curCard.front)}</div>
                  ${curCard.visual && curCard.visualPosition === "front" ? renderVisualSafe(curCard.visual) : ""}
                  ${
                    activeFcSession.flipped
                      ? `<div class="fc-back">
                          ${renderRichText(curCard.back)}
                          ${curCard.visual && curCard.visualPosition !== "front" ? renderVisualSafe(curCard.visual) : ""}
                         </div>`
                      : ""
                  }
                </div>
                <div class="muted-xs fc-hint-row">
                  <i data-lucide="${activeFcSession.flipped ? "gauge" : "mouse-pointer-click"}" style="width:14px;height:14px;"></i>
                  <span>${activeFcSession.flipped ? "Classifique o esforço de lembrança (teclas 1–4):" : "Toque no cartão (ou Espaço) para revelar a resposta"}</span>
                </div>
              </div>

              ${
                activeFcSession.flipped
                  ? `
                  <div class="fc-grade-bar">
                    <button class="fc-grade-btn" data-grade="1">
                      1 • Errei
                      <small>${labels[1]}</small>
                    </button>
                    <button class="fc-grade-btn" data-grade="2">
                      2 • Difícil
                      <small>${labels[2]}</small>
                    </button>
                    <button class="fc-grade-btn" data-grade="3">
                      3 • Bom
                      <small>${labels[3]}</small>
                    </button>
                    <button class="fc-grade-btn" data-grade="4">
                      4 • Fácil
                      <small>${labels[4]}</small>
                    </button>
                  </div>`
                  : ""
              }
            </div>`
        }
      `;

      refreshIcons();

      document.getElementById("fcModeDue")?.addEventListener("click", () => {
        activeFcSession.mode = "due";
        activeFcSession.queue = cards.filter((c) => window.FSRS.isDue(window.StudyStore.getState().flashcards[c.id]));
        activeFcSession.index = 0;
        activeFcSession.flipped = false;
        drawFc();
      });

      document.getElementById("fcModeAll")?.addEventListener("click", () => {
        activeFcSession.mode = "all";
        activeFcSession.queue = shuffleArray(cards);
        activeFcSession.index = 0;
        activeFcSession.flipped = false;
        drawFc();
      });

      document.getElementById("fcRestartAll")?.addEventListener("click", () => {
        activeFcSession.mode = "all";
        activeFcSession.queue = shuffleArray(cards);
        activeFcSession.index = 0;
        activeFcSession.flipped = false;
        drawFc();
      });

      document.getElementById("fcFlipBox")?.addEventListener("click", (e) => {
        if (e.target.closest(".zoomable-img") || e.target.closest(".zoomable-svg")) return;
        if (!activeFcSession.flipped) {
          activeFcSession.flipped = true;
          drawFc();
        }
      });

      container.querySelectorAll("[data-grade]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const grade = Number(btn.dataset.grade);
          const prev = curFsrs || window.FSRS.defaultState(curCard.id, moduleKey);
          const { state: nextState } = window.FSRS.computeNext(prev, grade, new Date());
          await window.StudyStore.saveFlashcardReview(curCard.id, moduleKey, nextState);
          activeFcSession.index++;
          activeFcSession.flipped = false;
          drawFc();
        });
      });
    }

    drawFc();
  }

  /* ------------------------------------------------------------------------
     Aba Mapa de Questões (Tabela Jira-like clicável -> Drawer)
     ------------------------------------------------------------------------ */
  function renderQuestionsJiraTable(container, questions) {
    const mast = window.StudyStore.getState().mastery;
    container.innerHTML = `
      <div class="jira-table-wrap">
        <table class="jira-table">
          <thead>
            <tr>
              <th>Chave</th>
              <th>Questão</th>
              <th>Categoria</th>
              <th>Status</th>
              <th>Histórico</th>
            </tr>
          </thead>
          <tbody>
            ${questions
              .map((q) => {
                const m = mast[q.id];
                let loz = `<span class="lozenge lozenge-todo">PENDENTE</span>`;
                if (m) {
                  loz = m.needs_review
                    ? `<span class="lozenge lozenge-rev">REVISAR</span>`
                    : `<span class="lozenge lozenge-done">DOMINADA</span>`;
                }
                const hist = m ? `${m.times_answered - m.times_wrong}/${m.times_answered} acertos` : "—";
                return `
                  <tr data-open-qid="${escapeHtml(q.id)}">
                    <td class="col-nowrap"><span class="issue-key">${escapeHtml(q.code || q.id)}</span></td>
                    <td style="font-weight:500;">${escapeHtml(q.question)}</td>
                    <td class="col-nowrap">${escapeHtml(q.category || "Conceitual")}</td>
                    <td class="col-nowrap">${loz}</td>
                    <td class="muted-xs col-nowrap tabular">${hist}</td>
                  </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    container.querySelectorAll("[data-open-qid]").forEach((tr) => {
      tr.addEventListener("click", () => {
        const q = questions.find((x) => x.id === tr.dataset.openQid);
        if (q) openQuestionDrawer(q);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Gerador de Simulado Misto (Interleaving)
     ------------------------------------------------------------------------ */
  async function renderMixedBuilder() {
    await loadAllModules();
    const allMods = [];
    for (const s of catalog.subjects) {
      for (const m of s.modules) {
        allMods.push({ subj: s, mod: m, count: moduleCache[m.key].questions.length });
      }
    }

    setWorkspaceHtml(`
      <div class="breadcrumbs">
        <a href="#view=dashboard" style="color:inherit;text-decoration:none;">Estudos Hub</a>
        <i data-lucide="chevron-right"></i>
        <span>Prática Intercalada (Interleaving)</span>
      </div>
      <div class="workspace-header">
        <div class="workspace-title-row">
          <i data-lucide="shuffle" class="brand-ico-accent"></i>
          <h1>Gerador de Simulado Misto</h1>
        </div>
      </div>

      <section class="mixed-config">
        <p class="muted-text" style="margin-top:0;">
          Misturar questões de diferentes módulos na mesma bateria (<strong>Interleaving</strong>) treina a discriminação conceitual sem saber o assunto da página de antemão.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end;margin-bottom:16px;">
          <label>
            <div class="muted-xs" style="margin-bottom:4px;font-weight:700;">QUANTIDADE DE QUESTÕES</div>
            <select id="mixedQty" class="status-select" style="height:36px;padding:0 12px;">
              <option value="10" selected>10 questões (Rápido)</option>
              <option value="15">15 questões (Padrão)</option>
              <option value="25">25 questões (Prova Completa)</option>
              <option value="999">Todas disponíveis</option>
            </select>
          </label>
          <button id="btnStartMixed" class="btn btn-primary">
            <i data-lucide="play"></i>
            <span>Sortear e Iniciar Simulado</span>
          </button>
        </div>

        <div class="muted-xs" style="margin-bottom:8px;font-weight:700;">MÓDULOS INCLUÍDOS NO SORTEIO:</div>
        <div class="mixed-mod-grid">
          ${allMods
            .map(
              ({ subj, mod, count }) => `
            <label class="mixed-mod-item">
              <span class="mixed-mod-left">
                <input type="checkbox" class="mixed-mod-chk" value="${escapeHtml(mod.key)}" checked />
                <span><strong>${escapeHtml(subj.id.toUpperCase())}:</strong> ${escapeHtml(mod.shortTitle)}</span>
              </span>
              <span class="mixed-mod-count tabular">${count} Q</span>
            </label>`
            )
            .join("")}
        </div>
      </section>

      <div id="mixedExamStage"></div>
    `);

    document.getElementById("btnStartMixed").addEventListener("click", () => {
      const checked = Array.from(document.querySelectorAll(".mixed-mod-chk:checked")).map((c) => c.value);
      if (checked.length === 0) {
        alert("Selecione pelo menos 1 módulo!");
        return;
      }
      const qty = Number(document.getElementById("mixedQty").value);
      let pool = [];
      for (const k of checked) {
        const d = moduleCache[k];
        pool.push(...d.questions.map((q) => Object.assign({}, q, { module_key: k })));
      }
      pool = shuffleArray(pool).slice(0, qty);
      initQuestionnaireView(document.getElementById("mixedExamStage"), {
        quizKey: `mixed-${checked.length}-modulos`,
        title: "Simulado Misto Intercalado",
        allQuestions: pool,
        defaultMode: "mixed",
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Caderno Global de Erros
     ------------------------------------------------------------------------ */
  async function renderErrorsNotebook() {
    await loadAllModules();
    const mast = window.StudyStore.getState().mastery;
    const wrongQuestions = [];

    for (const s of catalog.subjects) {
      for (const m of s.modules) {
        const d = moduleCache[m.key];
        for (const q of d.questions) {
          if (mast[q.id]?.needs_review) {
            wrongQuestions.push(Object.assign({}, q, { module_key: m.key }));
          }
        }
      }
    }

    setWorkspaceHtml(`
      <div class="breadcrumbs">
        <a href="#view=dashboard" style="color:inherit;text-decoration:none;">Estudos Hub</a>
        <i data-lucide="chevron-right"></i>
        <span>Recuperação Direcionada</span>
      </div>
      <div class="workspace-header">
        <div class="workspace-title-row">
          <i data-lucide="target" class="brand-ico-accent"></i>
          <h1>Caderno de Erros Global (${wrongQuestions.length})</h1>
        </div>
      </div>
      <div id="errorsStage"></div>
    `);

    if (wrongQuestions.length === 0) {
      document.getElementById("errorsStage").innerHTML = `
        <div class="empty-state-box empty-state-centered">
          <i data-lucide="check-circle-2" class="ok-ico" style="width:28px !important;height:28px !important;margin-bottom:8px;"></i>
          <h3 style="margin:4px 0 8px;">Caderno de Erros Zerado!</h3>
          <p class="muted-text" style="margin:0 auto 14px;max-width:46ch;">Nenhuma questão errada pendente de revisão no momento.</p>
          <a href="#view=mixed" class="btn btn-primary">
            <i data-lucide="shuffle"></i>
            <span>Iniciar Simulado Misto</span>
          </a>
        </div>`;
      refreshIcons();
      return;
    }

    initQuestionnaireView(document.getElementById("errorsStage"), {
      quizKey: "caderno-de-erros",
      title: "Revisão do Caderno de Erros",
      allQuestions: wrongQuestions,
      defaultMode: "errors_only",
    });
  }

  /* ------------------------------------------------------------------------
     Busca, Tema, Mobile Events e Auth
     ------------------------------------------------------------------------ */
  async function executeSearch(rawTerm) {
    const term = rawTerm.trim().toLowerCase();
    if (!term) return;
    els.sidebar.querySelectorAll(".nav-item.active, .module-link.active").forEach((el) => el.classList.remove("active"));
    await loadAllModules();
    const matches = [];
    for (const s of catalog.subjects) {
      for (const m of s.modules) {
        for (const q of moduleCache[m.key].questions) {
          if (
            q.question.toLowerCase().includes(term) ||
            (q.concept || "").toLowerCase().includes(term) ||
            (q.explanation || "").toLowerCase().includes(term)
          ) {
            matches.push(Object.assign({}, q, { module_key: m.key }));
          }
        }
      }
    }
    setWorkspaceHtml(`
      <div class="breadcrumbs">
        <a href="#view=dashboard" style="color:inherit;text-decoration:none;">Estudos Hub</a>
        <i data-lucide="chevron-right"></i>
        <span>Busca Global</span>
      </div>
      <div class="workspace-header">
        <div class="workspace-title-row">
          <i data-lucide="search" class="brand-ico-accent"></i>
          <h1>Resultados para "${escapeHtml(rawTerm)}" (${matches.length})</h1>
        </div>
      </div>
      <div id="searchStage"></div>
    `);
    renderQuestionsJiraTable(document.getElementById("searchStage"), matches);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("estudos_hub_theme", theme);
    const btn = document.getElementById("btnToggleTheme");
    btn.innerHTML = `<i data-lucide="${theme === "dark" ? "sun" : "moon"}"></i>`;
    refreshIcons();
  }

  function setupGlobalEvents() {
    // Em telas mobile, a sidebar inicia recolhida para não cobrir o conteúdo
    let prevIsMobile = isMobileViewport();
    if (prevIsMobile) {
      els.sidebar.classList.add("collapsed");
    }

    document.getElementById("btnToggleSidebar").addEventListener("click", () => {
      els.sidebar.classList.toggle("collapsed");
      syncMobileOverlay();
    });

    document.getElementById("btnCloseSidebarMobile")?.addEventListener("click", closeMobileNavigation);

    document.getElementById("mNavSubjects")?.addEventListener("click", () => {
      els.sidebar.classList.toggle("collapsed");
      syncMobileOverlay();
    });

    els.mobileOverlay?.addEventListener("click", () => {
      if (isMobileViewport()) {
        els.sidebar.classList.add("collapsed");
      }
      els.detailDrawer.classList.add("hidden");
      syncMobileOverlay();
    });

    // Click delegado em imagens e SVGs ampliáveis (Lightbox)
    document.addEventListener("click", (e) => {
      const img = e.target.closest(".zoomable-img");
      if (img) {
        e.stopPropagation();
        const card = img.closest(".visual-card");
        const title = card?.querySelector(".visual-head strong")?.textContent || img.alt || "";
        const caption = card?.querySelector(".visual-caption")?.textContent || "";
        openLightbox(img.src, caption ? `${title} — ${caption}` : title);
        return;
      }
      const svgWrap = e.target.closest(".zoomable-svg");
      if (svgWrap) {
        const svgEl = svgWrap.querySelector("svg");
        if (!svgEl) return;
        e.stopPropagation();
        const card = svgWrap.closest(".visual-card");
        const title = card?.querySelector(".visual-head strong")?.textContent || "Diagrama";
        openLightboxSvg(svgEl, title);
      }
    });

    document.getElementById("btnCloseLightbox")?.addEventListener("click", closeLightbox);
    els.imgLightboxModal?.addEventListener("click", (e) => {
      if (e.target === els.imgLightboxModal) closeLightbox();
    });

    document.getElementById("btnCloseDrawer").addEventListener("click", closeDrawer);

    document.getElementById("btnMixedExamTop").addEventListener("click", () => {
      window.location.hash = "view=mixed";
    });

    // Busca Mobile Toggle
    document.getElementById("btnMobileSearchToggle")?.addEventListener("click", () => {
      els.mobileSearchBar.classList.toggle("hidden");
      if (!els.mobileSearchBar.classList.contains("hidden")) {
        els.mobileSearchInput.focus();
      }
    });

    const savedTheme = localStorage.getItem("estudos_hub_theme") || "light";
    applyTheme(savedTheme);

    document.getElementById("btnToggleTheme").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    els.globalSearch.addEventListener("keydown", (e) => {
      if (e.key === "Enter") executeSearch(els.globalSearch.value);
    });
    els.mobileSearchInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        els.mobileSearchBar.classList.add("hidden");
        executeSearch(els.mobileSearchInput.value);
      }
    });

    window.addEventListener("resize", () => {
      const nowMobile = isMobileViewport();
      if (prevIsMobile && !nowMobile) {
        els.sidebar.classList.remove("collapsed");
      } else if (!prevIsMobile && nowMobile) {
        els.sidebar.classList.add("collapsed");
      }
      prevIsMobile = nowMobile;
      syncMobileOverlay();
    });

    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
      if (e.key === "Escape") {
        closeLightbox();
        closeDrawer();
        closeMobileNavigation();
        els.authModal.classList.add("hidden");
      }
      const flipBox = document.getElementById("fcFlipBox");
      if (!flipBox) return;
      if (e.code === "Space" && !activeFcSession?.flipped) {
        e.preventDefault();
        flipBox.click();
      } else if (activeFcSession?.flipped && ["1", "2", "3", "4"].includes(e.key)) {
        const gBtn = document.querySelector(`[data-grade="${e.key}"]`);
        if (gBtn) gBtn.click();
      }
    });

    document.getElementById("btnAuthModal").addEventListener("click", () => {
      els.authFeedback.classList.add("hidden");
      els.authModal.classList.remove("hidden");
    });
    document.getElementById("btnCloseAuthModal").addEventListener("click", () => {
      els.authModal.classList.add("hidden");
    });

    function showAuthMsg(msg, isErr) {
      els.authFeedback.textContent = msg;
      els.authFeedback.style.color = isErr ? "var(--loz-err-fg)" : "var(--loz-done-fg)";
      els.authFeedback.classList.remove("hidden");
    }

    document.getElementById("authForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        showAuthMsg("Autenticando e sincronizando...", false);
        await window.StudyStore.signIn(
          document.getElementById("authEmail").value.trim(),
          document.getElementById("authPassword").value
        );
        showAuthMsg("Sincronizado com sucesso!", false);
        route();
      } catch (err) {
        showAuthMsg(err.message || "Falha ao entrar.", true);
      }
    });

    document.getElementById("btnSignUp").addEventListener("click", async () => {
      const email = document.getElementById("authEmail").value.trim();
      const pw = document.getElementById("authPassword").value;
      if (!email || pw.length < 6) {
        showAuthMsg("Preencha e-mail válido e senha de no mínimo 6 caracteres.", true);
        return;
      }
      try {
        showAuthMsg("Criando conta...", false);
        const res = await window.StudyStore.signUp(email, pw);
        if (res.session) {
          showAuthMsg("Conta criada e conectada!", false);
          route();
        } else {
          showAuthMsg("Conta criada! Verifique o link enviado ao seu e-mail para ativar o login.", false);
        }
      } catch (err) {
        showAuthMsg(err.message || "Erro ao criar conta.", true);
      }
    });

    document.getElementById("btnForceSync").addEventListener("click", async () => {
      await window.StudyStore.syncBidirectional();
      route();
    });
    document.getElementById("btnExportBackup").addEventListener("click", () => {
      window.StudyStore.exportJson();
    });
    document.getElementById("btnLogout").addEventListener("click", async () => {
      await window.StudyStore.signOut();
      route();
    });

    window.addEventListener("hashchange", route);
  }

  async function boot() {
    refreshIcons();
    setupGlobalEvents();
    await loadCatalog();
    await window.StudyStore.init(updateSyncHeader);
    await route();
  }

  boot();
})();
