// Bodyverse Twin — scoring engine
// Converts lifestyle slider inputs into 0-100 health scores per body system.

export const DEFAULT_METRICS = {
  sleepHours: 7,
  steps: 8000,
  waterLitres: 2.5,
  mealQuality: 6,
  hoursSeated: 8,
  stress: 5,
  deepFocusHours: 3,
};

export const METRIC_CONFIG = [
  {
    key: 'sleepHours',
    label: 'Sleep',
    unit: 'hrs',
    min: 0,
    max: 12,
    step: 0.5,
    icon: 'moon',
  },
  {
    key: 'steps',
    label: 'Steps',
    unit: 'steps',
    min: 0,
    max: 25000,
    step: 500,
    icon: 'footprints',
  },
  {
    key: 'waterLitres',
    label: 'Water',
    unit: 'L',
    min: 0,
    max: 6,
    step: 0.1,
    icon: 'droplets',
  },
  {
    key: 'mealQuality',
    label: 'Meal Quality',
    unit: '/10',
    min: 0,
    max: 10,
    step: 1,
    icon: 'utensils',
  },
  {
    key: 'hoursSeated',
    label: 'Hours Seated',
    unit: 'hrs',
    min: 0,
    max: 16,
    step: 0.5,
    icon: 'armchair',
  },
  {
    key: 'stress',
    label: 'Stress',
    unit: '/10',
    min: 0,
    max: 10,
    step: 1,
    icon: 'brain',
  },
  {
    key: 'deepFocusHours',
    label: 'Deep Focus',
    unit: 'hrs',
    min: 0,
    max: 10,
    step: 0.5,
    icon: 'target',
  },
];

// Each metric is normalised to 0..1 (1 = ideal) then weighted per system.
const NORMALISERS = {
  // Peak sleep quality around 7.5-8h; both too little and too much hurt.
  sleepHours: (v) => clamp01(1 - Math.abs(v - 7.75) / 5),
  steps: (v) => clamp01(v / 12000),
  waterLitres: (v) => clamp01(1 - Math.abs(v - 2.5) / 3),
  mealQuality: (v) => clamp01(v / 10),
  hoursSeated: (v) => clamp01(1 - v / 14), // more sitting = worse
  stress: (v) => clamp01(1 - v / 10), // more stress = worse
  deepFocusHours: (v) => clamp01(v / 6),
};

// Weight of each lifestyle input per body system. Higher = stronger influence.
const WEIGHTS = {
  neural:    { sleepHours: 0.40, stress: 0.30, deepFocusHours: 0.20, waterLitres: 0.10 },
  cardio:    { steps: 0.30, sleepHours: 0.20, stress: 0.20, mealQuality: 0.15, waterLitres: 0.15 },
  respiratory: { steps: 0.30, stress: 0.15, waterLitres: 0.15, sleepHours: 0.20, deepFocusHours: 0.20 },
  digestive: { mealQuality: 0.45, waterLitres: 0.25, stress: 0.15, sleepHours: 0.15 },
  muscular:  { steps: 0.30, hoursSeated: 0.25, sleepHours: 0.20, waterLitres: 0.15, mealQuality: 0.10 },
  skeletal:  { hoursSeated: 0.30, steps: 0.25, mealQuality: 0.20, sleepHours: 0.15, waterLitres: 0.10 },
};

export const REGIONS = [
  {
    id: 'neural',
    name: 'Neural',
    tagline: 'Brain & nerves',
    description: 'Driven by sleep, stress and deep-focus time.',
  },
  {
    id: 'cardio',
    name: 'Cardio',
    tagline: 'Heart & vessels',
    description: 'Powered by movement, rest and hydration.',
  },
  {
    id: 'respiratory',
    name: 'Respiratory',
    tagline: 'Lungs & airways',
    description: 'Boosted by activity, calm and clean hydration.',
  },
  {
    id: 'digestive',
    name: 'Digestive',
    tagline: 'Gut & metabolism',
    description: 'Led by meal quality, water and low stress.',
  },
  {
    id: 'muscular',
    name: 'Muscular',
    tagline: 'Muscles & movement',
    description: 'Built with steps, sleep and time off the chair.',
  },
  {
    id: 'skeletal',
    name: 'Skeletal',
    tagline: 'Spine & bones',
    description: 'Depends on posture time, nutrition and movement.',
  },
];

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

/**
 * @param {Record<string, number>} metrics
 * @returns {Record<string, number>}
 */
export function computeScores(metrics) {
  /** @type {Record<string, number>} */
  const scores = {};
  for (const region of REGIONS) {
    const weights = WEIGHTS[region.id];
    let total = 0;
    let weightSum = 0;
    for (const [key, weight] of Object.entries(weights)) {
      const normaliser = NORMALISERS[key];
      const metricValue = metrics[key];
      total += weight * normaliser(metricValue);
      weightSum += weight;
    }
    scores[region.id] = Math.round((total / weightSum) * 100);
  }
  return scores;
}

/**
 * @param {Record<string, number>} scores
 * @returns {number}
 */
export function overallScore(scores) {
  const values = REGIONS.map((r) => scores[r.id]);
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
}

// Score bands shared by the figure and the cards.
export function scoreBand(score) {
  if (score >= 70) {
    return { key: 'good', label: 'Strong', color: '#1f9d55', fill: '#25a75d' };
  }
  if (score >= 40) {
    return { key: 'ok', label: 'Needs attention', color: '#e5a50a', fill: '#f0b429' };
  }
  return { key: 'risk', label: 'At risk', color: '#d43d4f', fill: '#e04a5c' };
}
