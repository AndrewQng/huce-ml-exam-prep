const STORAGE_KEY = 'huce_ml_608807_state_v1';

const DEFAULT_STATE = {
  readChapters: [],
  drillHistory: {},
  examHistory: []
};

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      readChapters: Array.isArray(parsed.readChapters) ? parsed.readChapters : [],
      drillHistory: parsed.drillHistory && typeof parsed.drillHistory === 'object' ? parsed.drillHistory : {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveProgress(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function toggleChapterRead(chapterId) {
  const state = loadProgress();
  const id = Number(chapterId);
  const idx = state.readChapters.indexOf(id);
  if (idx >= 0) {
    state.readChapters.splice(idx, 1);
  } else {
    state.readChapters.push(id);
    state.readChapters.sort((a, b) => a - b);
  }
  saveProgress(state);
  return state;
}

export function recordDrillAttempt(questionId, chapter, isCorrect, userAnswer) {
  const state = loadProgress();
  state.drillHistory[questionId] = {
    chapter,
    isCorrect: Boolean(isCorrect),
    userAnswer,
    updatedAt: Date.now()
  };
  saveProgress(state);
  return state;
}

export function recordExamAttempt(attempt) {
  const state = loadProgress();
  state.examHistory.unshift(attempt);
  if (state.examHistory.length > 30) {
    state.examHistory = state.examHistory.slice(0, 30);
  }
  saveProgress(state);
  return state;
}

export function resetAllProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return structuredClone(DEFAULT_STATE);
}
