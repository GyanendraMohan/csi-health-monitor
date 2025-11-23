export const generateRandomArray = (length, min, max) => {
  return Array.from({ length }, () => Math.random() * (max - min) + min);
};

export const generateRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};

export const generatePhaseArray = (length) => {
  return Array.from({ length }, () => Math.random() * 2 * Math.PI - Math.PI);
};

// New Generators for Advanced Features

export const ACTIVITIES = ['Sitting', 'Walking', 'Running', 'Lying Down', 'Standing'];
export const SLEEP_STAGES = ['Awake', 'REM', 'Light Sleep', 'Deep Sleep'];
export const POSTURES = ['Supine', 'Prone', 'Left Side', 'Right Side'];

export const generateActivity = () => {
  const rand = Math.random();
  if (rand < 0.5) return 'Sitting';
  if (rand < 0.7) return 'Walking';
  if (rand < 0.8) return 'Standing';
  if (rand < 0.9) return 'Lying Down';
  return 'Running';
};

export const generateSleepStage = () => {
  const rand = Math.random();
  if (rand < 0.1) return 'Awake';
  if (rand < 0.3) return 'REM';
  if (rand < 0.7) return 'Light Sleep';
  return 'Deep Sleep';
};

export const generateAnomalyScore = () => {
  // Generate a score between 0 and 1, mostly low (normal)
  const rand = Math.random();
  return rand > 0.95 ? 0.8 + Math.random() * 0.2 : Math.random() * 0.3;
};
