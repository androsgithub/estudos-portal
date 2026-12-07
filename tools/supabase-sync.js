/* ==========================================================================
   Cliente Offline-First + Sincronização Supabase Postgres (tools/supabase-sync.js)
   Protegido por RLS ((select auth.uid()) = user_id)
   ========================================================================== */

window.StudyStore = (function () {
  const SUPABASE_URL = "https://tpfaqyydsckvxmmlhfrc.supabase.co";
  const SUPABASE_KEY = "sb_publishable_Py2YGT_z4HQNEsH2gSw8Rw_bMUf1_3t";
  const STORAGE_KEY = "estudos_hub_state_v1";

  let sb = null;
  let currentUser = null;
  let onStateChangeCb = null;

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          modules: parsed.modules || {},
          attempts: parsed.attempts || [],
          mastery: parsed.mastery || {},
          flashcards: parsed.flashcards || {},
        };
      }
    } catch (e) {
      console.warn("Erro ao ler cache local:", e);
    }
    return { modules: {}, attempts: [], mastery: {}, flashcards: {} };
  }

  let state = loadLocal();

  function saveLocal() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (onStateChangeCb) onStateChangeCb(state, currentUser);
  }

  async function init(onChange) {
    onStateChangeCb = onChange;
    if (window.supabase && window.supabase.createClient) {
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      const { data } = await sb.auth.getSession();
      currentUser = data?.session?.user || null;
      if (currentUser) {
        await pullFromCloud();
      }
      sb.auth.onAuthStateChange(async (_event, session) => {
        currentUser = session?.user || null;
        if (currentUser) {
          await syncBidirectional();
        } else if (onStateChangeCb) {
          onStateChangeCb(state, null);
        }
      });
    }
    if (onStateChangeCb) onStateChangeCb(state, currentUser);
  }

  async function signIn(email, password) {
    if (!sb) throw new Error("Cliente Supabase indisponível.");
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    currentUser = data.user;
    await syncBidirectional();
    return data.user;
  }

  async function signUp(email, password) {
    if (!sb) throw new Error("Cliente Supabase indisponível.");
    const { data, error } = await sb.auth.signUp({ email, password });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    if (sb) await sb.auth.signOut();
    currentUser = null;
    if (onStateChangeCb) onStateChangeCb(state, null);
  }

  async function pullFromCloud() {
    if (!sb || !currentUser) return;
    const [modRes, attRes, mastRes, fcRes] = await Promise.all([
      sb.from("study_module_progress").select("*"),
      sb.from("quiz_attempts").select("*").order("created_at", { ascending: false }).limit(100),
      sb.from("question_mastery").select("*"),
      sb.from("flashcard_fsrs_state").select("*"),
    ]);

    if (!modRes.error && modRes.data) {
      for (const row of modRes.data) {
        const local = state.modules[row.module_key];
        if (!local || new Date(row.updated_at) >= new Date(local.updated_at || 0)) {
          state.modules[row.module_key] = {
            module_key: row.module_key,
            status: row.status,
            starred: row.starred,
            last_score_pct: row.last_score_pct !== null ? Number(row.last_score_pct) : null,
            best_score_pct: row.best_score_pct !== null ? Number(row.best_score_pct) : null,
            attempts_count: row.attempts_count || 0,
            updated_at: row.updated_at,
          };
        }
      }
    }

    if (!mastRes.error && mastRes.data) {
      for (const row of mastRes.data) {
        const local = state.mastery[row.question_id];
        if (!local || new Date(row.last_answered_at) >= new Date(local.last_answered_at || 0)) {
          state.mastery[row.question_id] = {
            question_id: row.question_id,
            module_key: row.module_key,
            wrong_streak: row.wrong_streak,
            times_answered: row.times_answered,
            times_wrong: row.times_wrong,
            needs_review: row.needs_review,
            last_answered_at: row.last_answered_at,
          };
        }
      }
    }

    if (!fcRes.error && fcRes.data) {
      for (const row of fcRes.data) {
        const local = state.flashcards[row.card_id];
        if (!local || (row.reps || 0) >= (local.reps || 0)) {
          state.flashcards[row.card_id] = {
            card_id: row.card_id,
            module_key: row.module_key,
            stability: row.stability,
            difficulty: row.difficulty,
            reps: row.reps,
            lapses: row.lapses,
            state: row.state,
            due_at: row.due_at,
            last_reviewed_at: row.last_reviewed_at,
          };
        }
      }
    }

    if (!attRes.error && attRes.data && attRes.data.length > 0) {
      const seen = new Set(attRes.data.map((a) => a.created_at));
      const localUnsynced = state.attempts.filter((a) => !seen.has(a.created_at));
      state.attempts = [
        ...localUnsynced,
        ...attRes.data.map((a) => ({
          quiz_key: a.quiz_key,
          mode: a.mode,
          total_questions: a.total_questions,
          correct_count: a.correct_count,
          score_pct: Number(a.score_pct),
          duration_sec: a.duration_sec,
          answers_json: a.answers_json || [],
          created_at: a.created_at,
          synced: true,
        })),
      ]
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 100);
    }

    saveLocal();
  }

  async function syncBidirectional() {
    if (!sb || !currentUser) return;
    await pullFromCloud();

    const uid = currentUser.id;
    const modRows = Object.values(state.modules).map((m) => ({
      user_id: uid,
      module_key: m.module_key,
      status: m.status || "todo",
      starred: Boolean(m.starred),
      last_score_pct: m.last_score_pct,
      best_score_pct: m.best_score_pct,
      attempts_count: m.attempts_count || 0,
      updated_at: m.updated_at || new Date().toISOString(),
    }));
    if (modRows.length) {
      await sb.from("study_module_progress").upsert(modRows, { onConflict: "user_id,module_key" });
    }

    const mastRows = Object.values(state.mastery).map((q) => ({
      user_id: uid,
      question_id: q.question_id,
      module_key: q.module_key,
      wrong_streak: q.wrong_streak || 0,
      times_answered: q.times_answered || 0,
      times_wrong: q.times_wrong || 0,
      needs_review: Boolean(q.needs_review),
      last_answered_at: q.last_answered_at || new Date().toISOString(),
    }));
    if (mastRows.length) {
      await sb.from("question_mastery").upsert(mastRows, { onConflict: "user_id,question_id" });
    }

    const fcRows = Object.values(state.flashcards).map((c) => ({
      user_id: uid,
      card_id: c.card_id,
      module_key: c.module_key,
      stability: c.stability || 0,
      difficulty: c.difficulty || 5,
      reps: c.reps || 0,
      lapses: c.lapses || 0,
      state: c.state || "new",
      due_at: c.due_at || new Date().toISOString(),
      last_reviewed_at: c.last_reviewed_at,
    }));
    if (fcRows.length) {
      await sb.from("flashcard_fsrs_state").upsert(fcRows, { onConflict: "user_id,card_id" });
    }

    const unsyncedAttempts = state.attempts.filter((a) => !a.synced);
    for (const att of unsyncedAttempts) {
      const { error } = await sb.from("quiz_attempts").insert({
        user_id: uid,
        quiz_key: att.quiz_key,
        mode: att.mode || "module",
        total_questions: att.total_questions,
        correct_count: att.correct_count,
        score_pct: att.score_pct,
        duration_sec: att.duration_sec || 0,
        answers_json: att.answers_json || [],
        created_at: att.created_at,
      });
      if (!error) att.synced = true;
    }
    saveLocal();
  }

  async function updateModuleMeta(moduleKey, patch) {
    const cur = state.modules[moduleKey] || {
      module_key: moduleKey,
      status: "todo",
      starred: false,
      last_score_pct: null,
      best_score_pct: null,
      attempts_count: 0,
    };
    const next = Object.assign({}, cur, patch, { updated_at: new Date().toISOString() });
    state.modules[moduleKey] = next;
    saveLocal();

    if (sb && currentUser) {
      const uid = currentUser.id;
      (async () => {
        try {
          await sb.from("study_module_progress").upsert(
            {
              user_id: uid,
              module_key: moduleKey,
              status: next.status,
              starred: next.starred,
              last_score_pct: next.last_score_pct,
              best_score_pct: next.best_score_pct,
              attempts_count: next.attempts_count,
              updated_at: next.updated_at,
            },
            { onConflict: "user_id,module_key" }
          );
        } catch (err) {
          console.warn("Falha ao sincronizar status do módulo:", err);
        }
      })();
    }
  }

  async function recordQuizAttempt({ quizKey, mode, total, correct, durationSec, detailedAnswers }) {
    const nowIso = new Date().toISOString();
    const pct = Math.round((correct / Math.max(1, total)) * 1000) / 10;

    // 1. Atualiza domínio individual de cada questão
    const masteryBatch = [];
    for (const ans of detailedAnswers) {
      const prev = state.mastery[ans.question_id] || {
        question_id: ans.question_id,
        module_key: ans.module_key,
        wrong_streak: 0,
        times_answered: 0,
        times_wrong: 0,
        needs_review: false,
      };
      const updated = {
        question_id: ans.question_id,
        module_key: ans.module_key,
        times_answered: prev.times_answered + 1,
        times_wrong: prev.times_wrong + (ans.is_correct ? 0 : 1),
        wrong_streak: ans.is_correct ? 0 : prev.wrong_streak + 1,
        needs_review: !ans.is_correct,
        last_answered_at: nowIso,
      };
      state.mastery[ans.question_id] = updated;
      masteryBatch.push(updated);
    }

    // 2. Atualiza status/nota do módulo quando for simulado de módulo
    if (mode === "module" && quizKey && !quizKey.startsWith("mixed")) {
      const prevMod = state.modules[quizKey] || {
        module_key: quizKey,
        status: "todo",
        starred: false,
        last_score_pct: null,
        best_score_pct: null,
        attempts_count: 0,
      };
      const best = prevMod.best_score_pct === null ? pct : Math.max(prevMod.best_score_pct, pct);
      const autoStatus = pct >= 80 ? "done" : pct >= 50 ? "in_progress" : "review";
      state.modules[quizKey] = {
        module_key: quizKey,
        status: autoStatus,
        starred: prevMod.starred,
        last_score_pct: pct,
        best_score_pct: best,
        attempts_count: (prevMod.attempts_count || 0) + 1,
        updated_at: nowIso,
      };
    }

    // 3. Registra tentativa no histórico
    const attemptObj = {
      quiz_key: quizKey,
      mode,
      total_questions: total,
      correct_count: correct,
      score_pct: pct,
      duration_sec: durationSec,
      answers_json: detailedAnswers,
      created_at: nowIso,
      synced: false,
    };
    state.attempts.unshift(attemptObj);
    state.attempts = state.attempts.slice(0, 100);
    saveLocal();

    if (sb && currentUser) {
      const uid = currentUser.id;
      (async () => {
        try {
          const { error } = await sb.from("quiz_attempts").insert({
            user_id: uid,
            quiz_key: quizKey,
            mode,
            total_questions: total,
            correct_count: correct,
            score_pct: pct,
            duration_sec: durationSec,
            answers_json: detailedAnswers,
            created_at: nowIso,
          });
          if (!error) {
            attemptObj.synced = true;
            saveLocal();
          }
          if (masteryBatch.length) {
            await sb.from("question_mastery").upsert(
              masteryBatch.map((m) => Object.assign({ user_id: uid }, m)),
              { onConflict: "user_id,question_id" }
            );
          }
          if (mode === "module" && state.modules[quizKey]) {
            const m = state.modules[quizKey];
            await sb.from("study_module_progress").upsert(
              Object.assign({ user_id: uid }, m),
              { onConflict: "user_id,module_key" }
            );
          }
        } catch (err) {
          console.warn("Sincronização da tentativa adiada (salvo localmente):", err);
        }
      })();
    }

    return attemptObj;
  }

  async function saveFlashcardReview(cardId, moduleKey, nextFsrsState) {
    state.flashcards[cardId] = nextFsrsState;
    saveLocal();
    if (sb && currentUser) {
      const uid = currentUser.id;
      (async () => {
        try {
          await sb.from("flashcard_fsrs_state").upsert(
            Object.assign({ user_id: uid, card_id: cardId, module_key: moduleKey }, nextFsrsState),
            { onConflict: "user_id,card_id" }
          );
        } catch (err) {
          console.warn("Falha ao sincronizar flashcard:", err);
        }
      })();
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "estudos-hub-progresso.json";
    a.click();
  }

  return {
    init,
    getState: () => state,
    getUser: () => currentUser,
    signIn,
    signUp,
    signOut,
    syncBidirectional,
    updateModuleMeta,
    recordQuizAttempt,
    saveFlashcardReview,
    exportJson,
  };
})();
