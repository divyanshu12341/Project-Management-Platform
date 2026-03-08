const TASKS_KEY = "projectpilot_tasks_v2";
const ACTIVITY_KEY = "projectpilot_activity_v2";
const DARK_MODE_KEY = "projectpilot_dark_mode_v1";
const VIEW_MODE_KEY = "projectpilot_view_mode_v1";

export const loadData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export const saveData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode.
  }
};

export const keys = {
  tasks: TASKS_KEY,
  activity: ACTIVITY_KEY,
  darkMode: DARK_MODE_KEY,
  viewMode: VIEW_MODE_KEY,
};