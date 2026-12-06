/* ==========================================================================
   Motor FSRS Leve para Agendamento de Flashcards (tools/fsrs.js)
   Grades: 1 = Errei (Again), 2 = Difícil (Hard), 3 = Bom (Good), 4 = Fácil (Easy)
   ========================================================================== */

window.FSRS = (function () {
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function defaultState(cardId, moduleKey) {
    return {
      card_id: cardId,
      module_key: moduleKey,
      stability: 0,
      difficulty: 5.0,
      reps: 0,
      lapses: 0,
      state: "new",
      due_at: new Date(0).toISOString(),
      last_reviewed_at: null,
    };
  }

  function computeNext(prev, grade, nowDate) {
    const now = nowDate || new Date();
    const s = Object.assign({}, prev);
    const isNew = s.reps === 0 || s.state === "new";

    // Atualiza dificuldade (1..10)
    const diffDelta = (3 - grade) * 0.85;
    s.difficulty = clamp((s.difficulty || 5.0) + diffDelta, 1.0, 10.0);

    let intervalMinutes = 10;

    if (grade === 1) {
      // Errei -> volta para reaprendizado em 10 min
      s.lapses = (s.lapses || 0) + 1;
      s.stability = Math.max(0.25, (s.stability || 1) * 0.35);
      s.state = isNew ? "learning" : "relearning";
      intervalMinutes = 10;
    } else if (isNew) {
      // Primeira revisão bem-sucedida
      if (grade === 2) {
        s.stability = 1.0;
        s.state = "learning";
        intervalMinutes = 60 * 12; // 12h
      } else if (grade === 3) {
        s.stability = 2.5;
        s.state = "review";
        intervalMinutes = 60 * 24 * 2; // 2d
      } else {
        s.stability = 5.0;
        s.state = "review";
        intervalMinutes = 60 * 24 * 5; // 5d
      }
    } else {
      // Revisões subsequentes (expansão FSRS guiada por estabilidade e dificuldade)
      const factor = (11 - s.difficulty) * 0.32 + 1.15;
      if (grade === 2) {
        s.stability = Math.max(1.0, s.stability * 1.25);
      } else if (grade === 3) {
        s.stability = Math.max(1.5, s.stability * factor);
      } else {
        s.stability = Math.max(2.5, s.stability * factor * 1.38);
      }
      s.state = "review";
      const days = Math.max(1, Math.round(s.stability));
      intervalMinutes = days * 24 * 60;
    }

    s.reps = (s.reps || 0) + 1;
    s.last_reviewed_at = now.toISOString();
    s.due_at = new Date(now.getTime() + intervalMinutes * 60 * 1000).toISOString();
    return { state: s, intervalMinutes };
  }

  function formatInterval(mins) {
    if (mins < 60) return mins + " min";
    const hours = mins / 60;
    if (hours < 24) return Math.round(hours) + " h";
    const days = Math.round(hours / 24);
    if (days < 30) return days + " d";
    const months = (days / 30).toFixed(1);
    return months.replace(".0", "") + " m";
  }

  function previewLabels(cardState) {
    const base = cardState || defaultState("", "");
    const now = new Date();
    return {
      1: formatInterval(computeNext(base, 1, now).intervalMinutes),
      2: formatInterval(computeNext(base, 2, now).intervalMinutes),
      3: formatInterval(computeNext(base, 3, now).intervalMinutes),
      4: formatInterval(computeNext(base, 4, now).intervalMinutes),
    };
  }

  function isDue(cardState) {
    if (!cardState || !cardState.due_at || cardState.state === "new") return true;
    return new Date(cardState.due_at).getTime() <= Date.now();
  }

  return {
    defaultState,
    computeNext,
    previewLabels,
    isDue,
  };
})();
