/* ==========================================================================
   Aplicação Principal Jira-like — Estudos Hub (tools/app.js)
   Suporta: Visão Geral, Questionários com Nota Final, Refazer Erros,
            Drawer Lateral Direito de Explicação, Flashcards FSRS e Simulado Misto
   ========================================================================== */

(function () {
  let catalog = null;
  const moduleCache = {}; // moduleKey -> JSON carregado

  // Estado da sessão ativa de Quiz ou Flashcards
  let activeQuizSession = null;
  let activeFcSession = null;

  const els = {
    sidebar: document.getElementById("sidebar"),
    starredList: document.getElementById("starredList"),
    subjectsTree: document.getElementById("subjectsTree"),
    mainContent: document.getElementById("mainContent"),
    detailDrawer: document.getElementById("detailDrawer"),
    drawerKey: document.getElementById("drawerKey"),
    drawerStatusPill: document.getElementById("drawerStatusPill"),
    drawerBody: document.getElementById("drawerBody"),
    globalSearch: document.getElementById("globalSearch"),
    globalErrorBadge: document.getElementById("globalErrorBadge"),
    syncDot: document.getElementById("syncDot"),
    syncLabel: document.getElementById("syncLabel"),
    authModal: document.getElementById("authModal"),
    loggedOutView: document.getElementById("loggedOutView"),
    loggedInView: document.getElementById("loggedInView"),
    userEmailDisplay: document.getElementById("userEmailDisplay"),
    authFeedback: document.getElementById("authFeedback"),
    themeIcon: document.getElementById("themeIcon"),
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
     Sidebar & Header Sync Status
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    if (!catalog) return;
    const st = window.StudyStore.getState();
    const hashParams = parseHash();

    document.getElementById("navDashboard").classList.toggle("active", hashParams.view === "dashboard");
    document.getElementById("navMixed").classList.toggle("active", hashParams.view === "mixed");
    document.getElementById("navErrors").classList.toggle("active", hashParams.view === "errors");

    // Contador global de questões pendentes no Caderno de Erros
    const errCount = Object.values(st.mastery).filter((m) => m.needs_review).length;
    els.globalErrorBadge.textContent = errCount;
    els.globalErrorBadge.classList.toggle("hidden", errCount === 0);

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
      els.starredList.innerHTML = `<div class="muted-xs" style="padding: 4px 10px;">Marque ★ em um módulo para fixar aqui.</div>`;
    } else {
      els.starredList.innerHTML = starredItems
        .map(
          ({ mod }) => `
        <a href="#module=${encodeURIComponent(mod.key)}&tab=quiz" class="module-link ${hashParams.module === mod.key ? "active" : ""}">
          <span>⭐ ${escapeHtml(mod.shortTitle)}</span>
        </a>`
        )
        .join("");
    }

    // Árvore de Matérias -> Submatérias
    els.subjectsTree.innerHTML = catalog.subjects
      .map((subj) => {
        const modsHtml = subj.modules
          .map((mod) => {
            const meta = st.modules[mod.key];
            const best = meta?.best_score_pct != null ? `${Math.round(meta.best_score_pct)}%` : "";
            const isAct = hashParams.module === mod.key;
            return `
              <a href="#module=${encodeURIComponent(mod.key)}&tab=${hashParams.tab || "quiz"}" class="module-link ${isAct ? "active" : ""}">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(mod.shortTitle)}</span>
                <span class="module-score-mini">${best}</span>
              </a>`;
          })
          .join("");
        return `
          <div class="subject-group">
            <div class="subject-header">
              <span class="subject-badge" style="background:${subj.color || "#0c66e4"}">${escapeHtml(subj.icon || "📚")}</span>
              <span>${escapeHtml(subj.title)}</span>
            </div>
            <div>${modsHtml}</div>
          </div>`;
      })
      .join("");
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
     Roteamento por Hash (#view=dashboard | #module=ihc/01-fundamentos&tab=quiz)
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
     1. Visão Geral (Dashboard Jira-like)
     ------------------------------------------------------------------------ */
  async function renderDashboard() {
    await loadAllModules();
    const st = window.StudyStore.getState();

    let totalQuestions = 0;
    let totalCards = 0;
    let dueCards = 0;
    const rows = [];

    for (const subj of catalog.subjects) {
      for (const mod of subj.modules) {
        const data = moduleCache[mod.key];
        const qCount = data.questions.length;
        const cCount = data.flashcards.length;
        totalQuestions += qCount;
        totalCards += cCount;
        for (const fc of data.flashcards) {
          if (window.FSRS.isDue(st.flashcards[fc.id])) dueCards++;
        }
        const meta = st.modules[mod.key] || { status: "todo", starred: false, last_score_pct: null, best_score_pct: null, attempts_count: 0 };
        rows.push({ subj, mod, qCount, cCount, meta });
      }
    }

    const attempts = st.attempts || [];
    const avgScore =
      attempts.length > 0
        ? (attempts.reduce((acc, a) => acc + Number(a.score_pct || 0), 0) / attempts.length).toFixed(1) + "%"
        : "—";
    const errCount = Object.values(st.mastery).filter((m) => m.needs_review).length;

    els.mainContent.innerHTML = `
      <div class="breadcrumbs">Estudos Hub / Painel Geral</div>
      <div class="workspace-header">
        <div class="workspace-title-row">
          <h1>Painel de Progresso e Retenção</h1>
        </div>
        <div style="display:flex;gap:8px;">
          <a href="#view=mixed" class="btn btn-primary">🔀 Gerar Simulado Misto</a>
          ${errCount > 0 ? `<a href="#view=errors" class="btn btn-danger-subtle">🎯 Revisar ${errCount} Erro(s)</a>` : ""}
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Média Geral nos Questionários</div>
          <div class="kpi-val">${avgScore}</div>
          <div class="muted-xs">${attempts.length} simulado(s) concluído(s)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Banco de Questões Ativo</div>
          <div class="kpi-val">${totalQuestions}</div>
          <div class="muted-xs">${errCount} marcada(s) para revisão</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Flashcards para Hoje (FSRS)</div>
          <div class="kpi-val">${dueCards} <span class="muted-xs">/ ${totalCards}</span></div>
          <div class="muted-xs">Repetição espaçada ativa</div>
        </div>
      </div>

      <h3 style="margin: 22px 0 10px;">Módulos por Matéria</h3>
      <div class="jira-table-wrap">
        <table class="jira-table">
          <thead>
            <tr>
              <th> ★ </th>
              <th>Chave</th>
              <th>Matéria / Submatéria</th>
              <th>Status</th>
              <th>Questões</th>
              <th>Flashcards</th>
              <th>Última / Melhor Nota</th>
              <th>Ações Rápidas</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(({ subj, mod, qCount, cCount, meta }) => {
                const scoreTxt =
                  meta.last_score_pct != null
                    ? `<strong>${ (meta.last_score_pct / 10).toFixed(1) }/10</strong> <span class="muted-xs">(melhor ${(meta.best_score_pct / 10).toFixed(1)})</span>`
                    : `<span class="muted-xs">Sem tentativa</span>`;
                return `
                <tr data-goto-mod="${escapeHtml(mod.key)}">
                  <td data-stop-row="1">
                    <button class="star-btn ${meta.starred ? "starred" : ""}" data-star-mod="${escapeHtml(mod.key)}">${meta.starred ? "★" : "☆"}</button>
                  </td>
                  <td><span class="issue-key">${escapeHtml(mod.code)}</span></td>
                  <td>
                    <div style="font-weight:600;">${escapeHtml(mod.title)}</div>
                    <div class="muted-xs">${escapeHtml(subj.title)}</div>
                  </td>
                  <td data-stop-row="1">
                    <select data-status-mod="${escapeHtml(mod.key)}" style="padding:3px 6px;border-radius:4px;border:1px solid var(--border);background:var(--bg-page);color:var(--text-main);font-size:12px;font-weight:600;">
                      <option value="todo" ${meta.status === "todo" ? "selected" : ""}>TO DO</option>
                      <option value="in_progress" ${meta.status === "in_progress" ? "selected" : ""}>IN PROGRESS</option>
                      <option value="review" ${meta.status === "review" ? "selected" : ""}>REVISAR</option>
                      <option value="done" ${meta.status === "done" ? "selected" : ""}>DOMINADO</option>
                    </select>
                  </td>
                  <td>${qCount}</td>
                  <td>${cCount}</td>
                  <td>${scoreTxt}</td>
                  <td data-stop-row="1" style="white-space:nowrap;">
                    <a href="#module=${encodeURIComponent(mod.key)}&tab=quiz" class="btn btn-primary btn-sm">Questionário</a>
                    <a href="#module=${encodeURIComponent(mod.key)}&tab=flashcards" class="btn btn-subtle btn-sm">Flashcards</a>
                  </td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>

      ${
        attempts.length > 0
          ? `
      <h3 style="margin: 26px 0 10px;">Últimas Notas Registradas</h3>
      <div class="jira-table-wrap">
        <table class="jira-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Bateria / Modo</th>
              <th>Acertos</th>
              <th>Nota Final</th>
              <th>Tempo</th>
            </tr>
          </thead>
          <tbody>
            ${attempts
              .slice(0, 8)
              .map((a) => {
                const d = new Date(a.created_at).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
                const nota10 = (a.score_pct / 10).toFixed(1);
                const cls = a.score_pct >= 80 ? "lozenge-done" : a.score_pct >= 60 ? "lozenge-rev" : "lozenge-err";
                return `
                <tr>
                  <td>${d}</td>
                  <td><strong>${escapeHtml(a.quiz_key)}</strong> <span class="muted-xs">(${escapeHtml(a.mode)})</span></td>
                  <td>${a.correct_count} / ${a.total_questions}</td>
                  <td><span class="lozenge ${cls}">${nota10} / 10 (${a.score_pct}%)</span></td>
                  <td>${a.duration_sec}s</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>`
          : ""
      }
    `;

    // Eventos da tabela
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
     2. Workspace de Submatéria (Abas: Questionário | Flashcards | Lista)
     ------------------------------------------------------------------------ */
  async function renderModuleWorkspace(moduleKey, activeTab) {
    const data = await getModuleData(moduleKey);
    const st = window.StudyStore.getState();
    const meta = st.modules[moduleKey] || { status: "todo", starred: false, last_score_pct: null, best_score_pct: null, attempts_count: 0 };

    const wrongIds = new Set(
      data.questions.filter((q) => st.mastery[q.id]?.needs_review).map((q) => q.id)
    );
    const dueCount = data.flashcards.filter((fc) => window.FSRS.isDue(st.flashcards[fc.id])).length;

    els.mainContent.innerHTML = `
      <div class="breadcrumbs">Matérias / ${escapeHtml(data.subject)} / ${escapeHtml(data.code)}</div>
      <div class="workspace-header">
        <div class="workspace-title-row">
          <button id="modStarBtn" class="star-btn ${meta.starred ? "starred" : ""}" title="Favoritar módulo">${meta.starred ? "★" : "☆"}</button>
          <h1>${escapeHtml(data.title)}</h1>
          ${statusLozenge(meta.status)}
        </div>
        <div class="muted-xs">
          ${
            meta.last_score_pct != null
              ? `Última nota: <strong>${(meta.last_score_pct / 10).toFixed(1)}/10</strong> • Melhor: <strong>${(meta.best_score_pct / 10).toFixed(1)}/10</strong> (${meta.attempts_count}x)`
              : "Ainda não avaliado"
          }
        </div>
      </div>

      <div class="jira-tabs">
        <button class="jira-tab ${activeTab === "quiz" ? "active" : ""}" data-tab="quiz">
          📋 Questionário & Nota (${data.questions.length})
        </button>
        <button class="jira-tab ${activeTab === "flashcards" ? "active" : ""}" data-tab="flashcards">
          🃏 Flashcards FSRS (${dueCount} p/ hoje de ${data.flashcards.length})
        </button>
        <button class="jira-tab ${activeTab === "list" ? "active" : ""}" data-tab="list">
          📊 Mapa de Questões (${wrongIds.size} em revisão)
        </button>
      </div>

      <div id="moduleTabBody"></div>
    `;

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
      });
    }
  }

  /* ------------------------------------------------------------------------
     Motor de Questionário / Simulado com Nota Final + Drawer Lateral
     ------------------------------------------------------------------------ */
  function initQuestionnaireView(container, { quizKey, title, allQuestions, defaultMode }) {
    const st = window.StudyStore.getState();
    const wrongPool = allQuestions.filter((q) => st.mastery[q.id]?.needs_review);

    activeQuizSession = {
      quizKey,
      title,
      allQuestions,
      filterMode: defaultMode === "errors_only" ? "errors_only" : "all",
      shuffled: false,
      questions: allQuestions.slice(),
      selections: {}, // qId -> chosenIdx
      submitted: false,
      startedAt: Date.now(),
      result: null,
    };

    function rebuildPool() {
      const latestMastery = window.StudyStore.getState().mastery;
      let pool =
        activeQuizSession.filterMode === "errors_only"
          ? allQuestions.filter((q) => latestMastery[q.id]?.needs_review)
          : allQuestions.slice();
      if (activeQuizSession.shuffled) {
        pool = shuffleArray(pool);
      }
      activeQuizSession.questions = pool;
      activeQuizSession.selections = {};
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
              <div class="muted-xs">RESULTADO DO QUESTIONÁRIO</div>
              <div class="score-big">Nota: ${nota10} / 10 <span style="font-size:18px;">(${r.score_pct}%)</span></div>
              <div class="muted-text">Você acertou <strong>${r.correct_count} de ${r.total_questions}</strong> questões em ${r.duration_sec}s. Clique em qualquer questão para abrir a explicação completa no painel direito!</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${
                r.correct_count < r.total_questions
                  ? `<button id="btnRetryWrongNow" class="btn btn-danger-subtle">🎯 Refazer só as que errei</button>`
                  : ""
              }
              <button id="btnResetQuiz" class="btn btn-primary">Nova Tentativa</button>
            </div>
          </div>`;
      }

      container.innerHTML = `
        <div class="toolbar-row">
          <div class="filter-pills">
            <button class="pill-btn ${activeQuizSession.filterMode === "all" ? "active" : ""}" id="pillAll">
              Todas as Questões (${allQuestions.length})
            </button>
            <button class="pill-btn ${activeQuizSession.filterMode === "errors_only" ? "active" : ""}" id="pillErrors" ${curWrongCount === 0 ? "disabled" : ""}>
              🔴 Só as que errei (${curWrongCount})
            </button>
            <button class="pill-btn ${activeQuizSession.shuffled ? "active" : ""}" id="pillShuffle">
              🔀 Embaralhar Ordem
            </button>
          </div>
          <div class="muted-xs">
            Respondidas: <strong>${answeredCount} / ${qs.length}</strong>
          </div>
        </div>

        ${scoreBannerHtml}

        ${
          qs.length === 0
            ? `<div class="kpi-card"><p>🎉 Nenhuma questão pendente neste filtro! Todas as questões estão dominadas.</p></div>`
            : qs
                .map((q, idx) => {
                  const chosen = activeQuizSession.selections[q.id];
                  const isSub = activeQuizSession.submitted;
                  const isCorrect = isSub && chosen === q.answerIndex;
                  const cardCls = isSub ? (isCorrect ? "graded-correct" : "graded-wrong") : "";

                  return `
                  <div class="question-card ${cardCls}" id="qcard-${escapeHtml(q.id)}">
                    <div class="q-meta">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="issue-key">${escapeHtml(q.code || `Q-${idx + 1}`)}</span>
                        <span class="lozenge lozenge-prog">${escapeHtml(q.category || "Conceitual")}</span>
                        ${q.interleaving ? `<span class="lozenge lozenge-rev">INTERLEAVING</span>` : ""}
                      </div>
                      ${
                        isSub
                          ? `<button class="btn btn-subtle btn-sm" data-inspect-q="${escapeHtml(q.id)}">
                              ${isCorrect ? "✅ Acertou • Ver Explicação" : "❌ Errou • Abrir Diagnóstico"}
                             </button>`
                          : ""
                      }
                    </div>
                    <div class="q-prompt">${idx + 1}. ${escapeHtml(q.question)}</div>
                    <div class="options-list">
                      ${q.options
                        .map((opt, oIdx) => {
                          let rowCls = "";
                          if (!isSub && chosen === oIdx) rowCls = "selected";
                          if (isSub) {
                            if (oIdx === q.answerIndex) rowCls = "correct-answer";
                            else if (chosen === oIdx && chosen !== q.answerIndex) rowCls = "wrong-choice";
                          }
                          const letter = String.fromCharCode(65 + oIdx);
                          return `
                            <div class="option-row ${rowCls}" data-qid="${escapeHtml(q.id)}" data-oidx="${oIdx}">
                              <strong>${letter})</strong>
                              <span>${escapeHtml(opt)}</span>
                            </div>`;
                        })
                        .join("")}
                    </div>
                  </div>`;
                })
                .join("")
        }

        ${
          !activeQuizSession.submitted && qs.length > 0
            ? `
          <div style="margin-top:20px;display:flex;align-items:center;justify-content:space-between;padding:14px 18px;background:var(--bg-surface);border:1px solid var(--border);border-radius:8px;">
            <span class="muted-text">Responda todas sem pressa — o gabarito só abre ao finalizar para garantir Active Recall real.</span>
            <button id="btnSubmitQuiz" class="btn btn-primary">✅ Finalizar e Calcular Nota</button>
          </div>`
            : ""
        }
      `;

      // Bindings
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

      container.querySelectorAll(".option-row").forEach((row) => {
        row.addEventListener("click", () => {
          if (activeQuizSession.submitted) {
            const qObj = qs.find((x) => x.id === row.dataset.qid);
            if (qObj) openQuestionDrawer(qObj, activeQuizSession.selections[qObj.id]);
            return;
          }
          activeQuizSession.selections[row.dataset.qid] = Number(row.dataset.oidx);
          drawQuiz();
        });
      });

      container.querySelectorAll("[data-inspect-q]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qObj = qs.find((x) => x.id === btn.dataset.inspectQ);
          if (qObj) openQuestionDrawer(qObj, activeQuizSession.selections[qObj.id]);
        });
      });

      document.getElementById("btnSubmitQuiz")?.addEventListener("click", async () => {
        if (Object.keys(activeQuizSession.selections).length < qs.length) {
          const ok = confirm(
            `Você respondeu ${Object.keys(activeQuizSession.selections).length} de ${qs.length} questões. Questões em branco contarão como erro. Deseja finalizar mesmo assim?`
          );
          if (!ok) return;
        }
        const durSec = Math.max(1, Math.round((Date.now() - activeQuizSession.startedAt) / 1000));
        let correct = 0;
        const detailed = qs.map((q) => {
          const chosen = activeQuizSession.selections[q.id] ?? -1;
          const isOk = chosen === q.answerIndex;
          if (isOk) correct++;
          return {
            question_id: q.id,
            module_key: q.module_key,
            chosen_index: chosen,
            correct_index: q.answerIndex,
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
        window.scrollTo({ top: 0, behavior: "smooth" });

        // Se errou alguma, já abre a primeira errada no Drawer lateral direito!
        const firstWrong = qs.find((q) => (activeQuizSession.selections[q.id] ?? -1) !== q.answerIndex);
        if (firstWrong) {
          openQuestionDrawer(firstWrong, activeQuizSession.selections[firstWrong.id]);
        }
      });

      document.getElementById("btnRetryWrongNow")?.addEventListener("click", () => {
        activeQuizSession.filterMode = "errors_only";
        rebuildPool();
      });

      document.getElementById("btnResetQuiz")?.addEventListener("click", () => {
        rebuildPool();
      });
    }

    if (defaultMode === "errors_only" && wrongPool.length > 0) {
      activeQuizSession.questions = wrongPool;
    }
    drawQuiz();
  }

  /* ------------------------------------------------------------------------
     Drawer Lateral Direito Estilo Jira (Explicação & Histórico da Questão)
     ------------------------------------------------------------------------ */
  function openQuestionDrawer(q, chosenIdx) {
    const mast = window.StudyStore.getState().mastery[q.id];
    els.drawerKey.textContent = q.code || q.id;

    if (mast) {
      els.drawerStatusPill.className = mast.needs_review ? "lozenge lozenge-rev" : "lozenge lozenge-done";
      els.drawerStatusPill.textContent = mast.needs_review ? "REVISAR" : "DOMINADA";
    } else {
      els.drawerStatusPill.className = "lozenge lozenge-todo";
      els.drawerStatusPill.textContent = "NOVA";
    }

    const correctLetter = String.fromCharCode(65 + q.answerIndex);
    const chosenText =
      chosenIdx != null && chosenIdx >= 0
        ? `${String.fromCharCode(65 + chosenIdx)}) ${escapeHtml(q.options[chosenIdx])}`
        : "Não respondida nesta sessão";

    els.drawerBody.innerHTML = `
      <div style="font-size:15px;font-weight:700;line-height:1.45;margin-bottom:12px;">
        ${escapeHtml(q.question)}
      </div>

      <div style="margin-bottom:12px;">
        <div class="muted-xs">ALTERNATIVA CORRETA</div>
        <div style="margin-top:4px;padding:8px 10px;border-radius:6px;background:var(--loz-done-bg);color:var(--loz-done-fg);font-weight:600;">
          ${correctLetter}) ${escapeHtml(q.options[q.answerIndex])}
        </div>
      </div>

      ${
        chosenIdx !== undefined
          ? `
        <div style="margin-bottom:12px;">
          <div class="muted-xs">SUA MARCAÇÃO</div>
          <div style="margin-top:4px;font-size:13px;">${chosenText}</div>
        </div>`
          : ""
      }

      <div class="explanation-box">
        <div style="font-weight:700;margin-bottom:6px;">💡 Raciocínio & Explicação Científica</div>
        <div style="font-size:13.5px;line-height:1.55;">${escapeHtml(q.explanation)}</div>
      </div>

      ${
        q.concept
          ? `
        <div style="margin-top:14px;">
          <span class="muted-xs">CONCEITO ATÔMICO NO OBSIDIAN:</span>
          <div style="margin-top:4px;"><span class="lozenge lozenge-prog">⚛️ [[${escapeHtml(q.concept)}]]</span></div>
        </div>`
          : ""
      }

      ${
        mast
          ? `
        <div style="margin-top:18px;padding-top:12px;border-top:1px solid var(--border);" class="muted-xs">
          Histórico pessoal nesta questão: respondida <strong>${mast.times_answered}x</strong> • erros: <strong>${mast.times_wrong}x</strong>.
        </div>`
          : ""
      }
    `;
    els.detailDrawer.classList.remove("hidden");
  }

  function closeDrawer() {
    els.detailDrawer.classList.add("hidden");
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

      container.innerHTML = `
        <div class="toolbar-row">
          <div class="filter-pills">
            <button class="pill-btn ${activeFcSession.mode === "due" ? "active" : ""}" id="fcModeDue">
              📅 Pendentes para Hoje (${cards.filter((c) => window.FSRS.isDue(window.StudyStore.getState().flashcards[c.id])).length})
            </button>
            <button class="pill-btn ${activeFcSession.mode === "all" ? "active" : ""}" id="fcModeAll">
              📚 Praticar Todos (${cards.length})
            </button>
          </div>
          <div class="muted-xs">
            ${q.length > 0 ? `Cartão <strong>${Math.min(activeFcSession.index + 1, q.length)} de ${q.length}</strong> (Atalho: Espaço vira, 1-4 avalia)` : ""}
          </div>
        </div>

        ${
          !curCard
            ? `
            <div class="kpi-card" style="text-align:center;padding:32px;">
              <h3>🎉 Sessão de Flashcards Concluída!</h3>
              <p class="muted-text">Todos os cartões desta fila foram revisados e reagendados pelo algoritmo FSRS.</p>
              <button id="fcRestartAll" class="btn btn-primary" style="margin-top:8px;">Revisar Baralho Completo</button>
            </div>`
            : `
            <div class="fc-container">
              <div class="fc-card" id="fcFlipBox">
                <div>
                  <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
                    <span class="issue-key">${escapeHtml(curCard.id.toUpperCase())}</span>
                    <span class="lozenge lozenge-prog">${escapeHtml(curCard.tag || "Conceito Atômico")}</span>
                  </div>
                  <div class="fc-front">${escapeHtml(curCard.front)}</div>
                  ${
                    activeFcSession.flipped
                      ? `<div class="fc-back">${escapeHtml(curCard.back)}</div>`
                      : ""
                  }
                </div>
                <div class="muted-xs" style="margin-top:20px;text-align:center;">
                  ${activeFcSession.flipped ? "Classifique o esforço de lembrança abaixo:" : "👆 Clique no cartão (ou aperte Espaço) para revelar a resposta"}
                </div>
              </div>

              ${
                activeFcSession.flipped
                  ? `
                  <div class="fc-grade-bar">
                    <button class="fc-grade-btn" data-grade="1" style="border-color:#ae2e24;">
                      1 • Errei
                      <small>${labels[1]}</small>
                    </button>
                    <button class="fc-grade-btn" data-grade="2" style="border-color:#974f0c;">
                      2 • Difícil
                      <small>${labels[2]}</small>
                    </button>
                    <button class="fc-grade-btn" data-grade="3" style="border-color:#0c66e4;">
                      3 • Bom
                      <small>${labels[3]}</small>
                    </button>
                    <button class="fc-grade-btn" data-grade="4" style="border-color:#1f845a;">
                      4 • Fácil
                      <small>${labels[4]}</small>
                    </button>
                  </div>`
                  : ""
              }
            </div>`
        }
      `;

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

      document.getElementById("fcFlipBox")?.addEventListener("click", () => {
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
                    <td><span class="issue-key">${escapeHtml(q.code || q.id)}</span></td>
                    <td style="font-weight:500;">${escapeHtml(q.question)}</td>
                    <td>${escapeHtml(q.category || "Conceitual")}</td>
                    <td>${loz}</td>
                    <td class="muted-xs">${hist}</td>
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
     3. Gerador de Simulado Misto (Interleaving entre Módulos/Matérias)
     ------------------------------------------------------------------------ */
  async function renderMixedBuilder() {
    await loadAllModules();
    const allMods = [];
    for (const s of catalog.subjects) {
      for (const m of s.modules) {
        allMods.push({ subj: s, mod: m, count: moduleCache[m.key].questions.length });
      }
    }

    els.mainContent.innerHTML = `
      <div class="breadcrumbs">Estudos Hub / Prática Intercalada (Interleaving)</div>
      <div class="workspace-header">
        <div class="workspace-title-row">
          <h1>🔀 Gerador de Simulado Misto</h1>
        </div>
      </div>

      <div class="question-card" style="margin-bottom:20px;">
        <p class="muted-text" style="margin-top:0;">
          Misturar questões de diferentes submatérias na mesma prova (<strong>Interleaving</strong>) obriga o cérebro a diagnosticar qual conceito aplicar sem saber o "assunto da página" de antemão.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;margin-bottom:14px;">
          <label>
            <div class="muted-xs" style="margin-bottom:4px;">QUANTIDADE DE QUESTÕES</div>
            <select id="mixedQty" style="padding:7px 12px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-page);color:var(--text-main);font-weight:600;">
              <option value="10" selected>10 questões (Rápido)</option>
              <option value="15">15 questões (Padrão)</option>
              <option value="25">25 questões (Prova Completa)</option>
              <option value="999">Todas disponíveis</option>
            </select>
          </label>
          <button id="btnStartMixed" class="btn btn-primary">🚀 Sortear e Iniciar Simulado</button>
        </div>

        <div class="muted-xs" style="margin-bottom:6px;">SELECIONE OS MÓDULOS INCLUÍDOS:</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;">
          ${allMods
            .map(
              ({ subj, mod, count }) => `
            <label style="display:flex;align-items:center;gap:8px;padding:6px 10px;border:1px solid var(--border);border-radius:6px;cursor:pointer;">
              <input type="checkbox" class="mixed-mod-chk" value="${escapeHtml(mod.key)}" checked />
              <span><strong>${escapeHtml(subj.title)}:</strong> ${escapeHtml(mod.shortTitle)} <span class="muted-xs">(${count})</span></span>
            </label>`
            )
            .join("")}
        </div>
      </div>

      <div id="mixedExamStage"></div>
    `;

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
     4. Caderno Global de Erros (#view=errors)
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

    els.mainContent.innerHTML = `
      <div class="breadcrumbs">Estudos Hub / Recuperação Direcionada</div>
      <div class="workspace-header">
        <div class="workspace-title-row">
          <h1>🎯 Caderno de Erros Global (${wrongQuestions.length})</h1>
        </div>
      </div>
      <div id="errorsStage"></div>
    `;

    if (wrongQuestions.length === 0) {
      document.getElementById("errorsStage").innerHTML = `
        <div class="kpi-card" style="padding:28px;text-align:center;">
          <h3>✅ Caderno de Erros Zerado!</h3>
          <p class="muted-text">Nenhuma questão errada pendente de domínio no momento.</p>
          <a href="#view=mixed" class="btn btn-primary">Fazer um Simulado Misto</a>
        </div>`;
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
     Busca Global, Tema, Teclado e Modal Auth
     ------------------------------------------------------------------------ */
  function setupGlobalEvents() {
    document.getElementById("btnToggleSidebar").addEventListener("click", () => {
      els.sidebar.classList.toggle("collapsed");
    });

    document.getElementById("btnCloseDrawer").addEventListener("click", closeDrawer);

    document.getElementById("btnMixedExamTop").addEventListener("click", () => {
      window.location.hash = "view=mixed";
    });

    // Tema claro/escuro
    const savedTheme = localStorage.getItem("estudos_hub_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    els.themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

    document.getElementById("btnToggleTheme").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("estudos_hub_theme", next);
      els.themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
    });

    // Busca rápida global
    els.globalSearch.addEventListener("keydown", async (e) => {
      if (e.key !== "Enter") return;
      const term = els.globalSearch.value.trim().toLowerCase();
      if (!term) return;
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
      els.mainContent.innerHTML = `
        <div class="breadcrumbs">Busca Global</div>
        <div class="workspace-header"><h1>🔍 Resultados para "${escapeHtml(els.globalSearch.value)}" (${matches.length})</h1></div>
        <div id="searchStage"></div>
      `;
      renderQuestionsJiraTable(document.getElementById("searchStage"), matches);
    });

    // Atalhos de teclado nos Flashcards (Space / 1..4)
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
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

    // Modal Supabase Auth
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
    setupGlobalEvents();
    await loadCatalog();
    await window.StudyStore.init(updateSyncHeader);
    await route();
  }

  boot();
})();
