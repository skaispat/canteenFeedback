import {
  ALL_VALUE,
  OTHER_VALUE,
  VALUE_SEPARATOR,
  questions,
} from '../config/formConfig.js';

/**
 * Numeric 1-5 rating scales for each rated question in `canteen_feedback`.
 * Higher values always indicate a better rating.
 */
export const SCORE_MAPS = {
  food_taste: {
    'Very Good': 5,
    Good: 4,
    Average: 3,
    Poor: 2,
    'Very Poor': 1,
  },
  food_quality: {
    'Very Good': 5,
    Good: 4,
    Average: 3,
    Poor: 2,
    'Very Poor': 1,
  },
  food_quantity: {
    Yes: 5,
    Sometimes: 3,
    No: 1,
  },
  food_variety: {
    Yes: 5,
    'To Some Extent': 3,
    No: 1,
  },
  canteen_cleanliness: {
    'Very Good': 5,
    Good: 4,
    Average: 3,
    Poor: 2,
    'Very Poor': 1,
  },
  utensils_cleanliness: {
    'Very Good': 5,
    Good: 4,
    Average: 3,
    Poor: 2,
    'Very Poor': 1,
  },
  drinking_water: {
    Good: 5,
    Average: 3,
    'Needs Improvement': 1,
  },
  seating_arrangement: {
    Yes: 5,
    'Needs Improvement': 3,
    No: 1,
  },
  food_timing: {
    Always: 5,
    Sometimes: 3,
    No: 1,
  },
  overall_satisfaction: {
    'Very Satisfied': 5,
    Satisfied: 4,
    Average: 3,
    Dissatisfied: 2,
    'Very Dissatisfied': 1,
  },
};

export const RATED_QUESTION_IDS = Object.keys(SCORE_MAPS);

/**
 * Short bilingual labels for the 10 rated categories so summary cards stay scannable.
 */
export const CATEGORY_SHORT_LABELS = {
  food_taste: { en: 'Food Taste', hi: 'भोजन का स्वाद' },
  food_quality: { en: 'Food Quality & Freshness', hi: 'गुणवत्ता एवं ताजगी' },
  food_quantity: { en: 'Food Quantity', hi: 'भोजन की मात्रा' },
  food_variety: { en: 'Food Variety', hi: 'भोजन में वैरायटी' },
  canteen_cleanliness: { en: 'Canteen Cleanliness', hi: 'कैंटीन की सफाई' },
  utensils_cleanliness: { en: 'Utensils Cleanliness', hi: 'बर्तनों की सफाई' },
  drinking_water: { en: 'Drinking Water', hi: 'पीने का पानी' },
  seating_arrangement: { en: 'Seating Arrangement', hi: 'बैठने की व्यवस्था' },
  food_timing: { en: 'Food Timing', hi: 'भोजन का समय' },
  overall_satisfaction: { en: 'Overall Satisfaction', hi: 'समग्र संतुष्टि' },
};

/**
 * Parse a stored answer string (single value, comma-separated multi-select, or "All of the above")
 * into a numeric score on a 1-5 scale. Supports English values, Hindi labels, and case-insensitive matching.
 */
export function parseFieldScore(rawValue, questionId) {
  const scale = SCORE_MAPS[questionId];
  if (!scale || typeof rawValue !== 'string') return null;

  const trimmed = rawValue.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (lower === ALL_VALUE.toLowerCase() || trimmed === 'उपरोक्त सभी') {
    const scores = Object.values(scale);
    return scores.reduce((sum, v) => sum + v, 0) / scores.length;
  }

  const question = questions.find((q) => q.id === questionId);
  const lookup = new Map();
  Object.entries(scale).forEach(([key, score]) => {
    lookup.set(key.toLowerCase(), score);
  });
  if (question?.options) {
    question.options.forEach((opt) => {
      const score = scale[opt.value];
      if (typeof score === 'number') {
        if (opt.en) lookup.set(opt.en.toLowerCase(), score);
        if (opt.hi) lookup.set(opt.hi.toLowerCase(), score);
      }
    });
  }

  const tokens = trimmed
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

  const matched = tokens
    .map((token) => lookup.get(token.toLowerCase()))
    .filter((score) => typeof score === 'number');

  if (matched.length === 0) return null;
  return matched.reduce((sum, v) => sum + v, 0) / matched.length;
}

/**
 * Compute the average 1-5 rating for a single feedback submission row.
 */
export function computeResponseRating(row) {
  if (!row) return null;
  const scores = RATED_QUESTION_IDS.map((id) => parseFieldScore(row[id], id)).filter(
    (s) => typeof s === 'number'
  );
  if (scores.length === 0) return null;
  return scores.reduce((sum, v) => sum + v, 0) / scores.length;
}

/**
 * Compute overall average rating, per-category averages, and improvement area distribution.
 */
export function computeFeedbackSummary(rows) {
  const totalResponses = rows.length;
  const rowRatings = rows.map(computeResponseRating).filter((v) => typeof v === 'number');
  const overallAverage =
    rowRatings.length > 0
      ? rowRatings.reduce((sum, v) => sum + v, 0) / rowRatings.length
      : null;

  const categoryAverages = RATED_QUESTION_IDS.map((id) => {
    const values = rows.map((row) => parseFieldScore(row[id], id)).filter((v) => typeof v === 'number');
    const average = values.length > 0 ? values.reduce((sum, v) => sum + v, 0) / values.length : null;
    return {
      id,
      label: CATEGORY_SHORT_LABELS[id],
      average,
      count: values.length,
    };
  });

  const improvementQuestion = questions.find((q) => q.id === 'improvement_area');
  const improvementMap = new Map();
  if (improvementQuestion) {
    improvementQuestion.options.forEach((opt) => improvementMap.set(opt.value, 0));
  }

  rows.forEach((row) => {
    const raw = row.improvement_area;
    if (typeof raw !== 'string' || !raw.trim()) return;
    const trimmed = raw.trim();
    const items =
      trimmed === ALL_VALUE && improvementQuestion
        ? improvementQuestion.options.map((o) => o.value)
        : trimmed.split(',').map((s) => s.trim()).filter(Boolean);

    items.forEach((item) => {
      improvementMap.set(item, (improvementMap.get(item) || 0) + 1);
    });
  });

  const improvementPriorities = Array.from(improvementMap.entries())
    .map(([value, count]) => ({
      value,
      count,
      percentage: totalResponses > 0 ? Math.round((count / totalResponses) * 100) : 0,
    }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);

  return {
    totalResponses,
    overallAverage,
    categoryAverages,
    improvementPriorities,
  };
}

/**
 * Translate a stored DB answer value into the active UI language.
 */
export function translateStoredValue(rawValue, questionId, lang) {
  if (!rawValue || typeof rawValue !== 'string') return '';
  const trimmed = rawValue.trim();
  if (!trimmed) return '';

  const question = questions.find((q) => q.id === questionId);
  if (!question || !question.options) return trimmed;

  if (trimmed === ALL_VALUE) {
    return lang === 'hi' ? 'उपरोक्त सभी' : ALL_VALUE;
  }

  if (trimmed.startsWith(`${OTHER_VALUE}:`)) {
    const detail = trimmed.slice(OTHER_VALUE.length + 1).trim();
    const otherOpt = question.options.find((o) => o.value === OTHER_VALUE);
    const otherLabel = otherOpt ? otherOpt[lang] : OTHER_VALUE;
    return detail ? `${otherLabel}: ${detail}` : otherLabel;
  }

  return trimmed
    .split(',')
    .map((part) => {
      const token = part.trim();
      const opt = question.options.find((o) => o.value === token);
      return opt ? opt[lang] : token;
    })
    .join(VALUE_SEPARATOR);
}

/**
 * Return a human-readable rating tier key for a 1-5 score.
 */
export function getRatingTierKey(score) {
  if (score === null || Number.isNaN(score)) return null;
  if (score >= 4.5) return 'ratingExcellent';
  if (score >= 3.8) return 'ratingVeryGood';
  if (score >= 3.0) return 'ratingGood';
  if (score >= 2.2) return 'ratingAverage';
  return 'ratingNeedsImprovement';
}

export function roundRating(score) {
  if (score === null || typeof score !== 'number' || Number.isNaN(score)) return null;
  return Math.round((score + 1e-9) * 10) / 10;
}

export function formatScore(score) {
  const rounded = roundRating(score);
  if (rounded === null) return '—';
  return rounded.toFixed(1);
}

export function formatDateTime(isoString, lang) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return String(isoString);
  return date.toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function escapeCsvCell(value) {
  if (value === null || value === undefined) return '';
  let str = String(value);
  // Prevent Excel CSV formula injection on user-entered text
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Export all feedback rows along with per-row ratings and an overall summary block as a UTF-8 BOM CSV file.
 */
export function exportFeedbackToCsv(rows, summary, lang) {
  const headers = [
    'S.No',
    'Submitted At',
    'Overall Rating (/5)',
    ...questions.map((q) => q.label.en),
  ];

  const dataRows = rows.map((row, index) => {
    const rating = roundRating(computeResponseRating(row));
    const submittedAt = row.created_at || row.inserted_at || '';
    return [
      index + 1,
      submittedAt ? new Date(submittedAt).toISOString() : '',
      rating !== null ? rating.toFixed(1) : '',
      ...questions.map((q) => row[q.id] ?? ''),
    ];
  });

  const overallRounded = roundRating(summary.overallAverage);

  const summaryLines = [
    [],
    ['SUMMARY REPORT'],
    ['Total Responses', summary.totalResponses],
    [
      'Overall Average Rating (/5)',
      overallRounded !== null ? overallRounded.toFixed(1) : 'N/A',
    ],
    [],
    ['Category', 'Average Rating (/5)', 'Responses Count'],
    ...summary.categoryAverages.map((cat) => {
      const catRounded = roundRating(cat.average);
      return [
        cat.label[lang] || cat.label.en,
        catRounded !== null ? catRounded.toFixed(1) : 'N/A',
        cat.count,
      ];
    }),
  ];

  const allLines = [headers, ...dataRows, ...summaryLines]
    .map((line) => line.map(escapeCsvCell).join(','))
    .join('\r\n');

  // Prepend UTF-8 BOM so Excel renders Hindi Devanagari text correctly
  const blob = new Blob(['\uFEFF', allLines], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);

  const link = document.createElement('a');
  link.href = url;
  link.download = `ska-ispat-canteen-ratings-${dateStamp}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
