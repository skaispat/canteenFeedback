import { useCallback, useEffect, useMemo, useState } from 'react';
import { questions, uiText } from '../config/formConfig';
import { supabase } from '../lib/supabaseClient';
import {
  computeFeedbackSummary,
  computeResponseRating,
  exportFeedbackToCsv,
  formatDateTime,
  formatScore,
  getRatingTierKey,
  translateStoredValue,
} from '../utils/ratings';

function StarRatingDisplay({ score, size = 'md', tone = 'dark' }) {
  const safeScore = typeof score === 'number' && !Number.isNaN(score) ? score : 0;

  return (
    <div
      className={`star-row star-row--${size} star-row--${tone}`}
      aria-hidden="true"
    >
      {[1, 2, 3, 4, 5].map((index) => {
        const fillPercent = Math.max(0, Math.min(100, (safeScore - (index - 1)) * 100));
        return (
          <span key={index} className="star-item">
            <svg viewBox="0 0 24 24" className="star-svg star-svg--empty">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span className="star-fill" style={{ width: `${fillPercent}%` }}>
              <svg viewBox="0 0 24 24" className="star-svg star-svg--filled">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </span>
          </span>
        );
      })}
    </div>
  );
}

function getRowTimestamp(row) {
  return row.created_at || row.inserted_at || null;
}

function sortRowsNewestFirst(data) {
  return [...data].sort((a, b) => {
    const tA = getRowTimestamp(a);
    const tB = getRowTimestamp(b);
    if (tA && tB) {
      return new Date(tB).getTime() - new Date(tA).getTime();
    }
    if (typeof a.id === 'number' && typeof b.id === 'number') {
      return b.id - a.id;
    }
    return 0;
  });
}

function hasWrittenComment(row) {
  return Boolean(
    (row.new_food_items && row.new_food_items.trim()) ||
      (row.biggest_problem && row.biggest_problem.trim()) ||
      (row.suggestions && row.suggestions.trim())
  );
}

export default function ReviewsView({ lang, onBack }) {
  const t = uiText[lang];
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentsOnly, setCommentsOnly] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('ALL');

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    setError('');

    const { data, error: fetchError } = await supabase.from('canteen_feedback').select('*');

    if (fetchError) {
      console.error('Failed to fetch feedback:', fetchError);
      setError(t.reviewsLoadError);
      setLoading(false);
      return;
    }

    setRows(sortRowsNewestFirst(data || []));
    setLoading(false);
  }, [t.reviewsLoadError]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const summary = useMemo(() => computeFeedbackSummary(rows), [rows]);

  const departmentOptions = useMemo(() => {
    const deptQuestion = questions.find((q) => q.id === 'department');
    return deptQuestion ? deptQuestion.options : [];
  }, []);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (commentsOnly && !hasWrittenComment(row)) return false;
      if (selectedDepartment !== 'ALL') {
        const dept = (row.department || '').trim();
        if (selectedDepartment === 'Other') {
          return dept === 'Other' || dept.startsWith('Other:');
        }
        return dept === selectedDepartment;
      }
      return true;
    });
  }, [rows, commentsOnly, selectedDepartment]);

  const tierKey = getRatingTierKey(summary.overallAverage);
  const responseCountLabel =
    summary.totalResponses === 1 ? t.responsesSingular : t.responsesPlural;

  return (
    <section className="reviews-view" aria-label={t.reviewsTitle}>
      <div className="reviews-topbar">
        <button type="button" className="reviews-back-btn" onClick={onBack}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>{t.backToForm}</span>
        </button>

        <div className="reviews-topbar__actions">
          <button
            type="button"
            className="btn-outline"
            onClick={fetchReviews}
            disabled={loading}
            title={t.refreshButton}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            <span className="btn-label-hide-xs">{t.refreshButton}</span>
          </button>

          <button
            type="button"
            className="btn-export"
            onClick={() => exportFeedbackToCsv(rows, summary, lang)}
            disabled={loading || rows.length === 0}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{t.exportCsvButton}</span>
          </button>
        </div>
      </div>

      <div className="reviews-header">
        <h2 className="reviews-header__title">{t.reviewsTitle}</h2>
        <p className="reviews-header__subtitle">{t.reviewsSubtitle}</p>
      </div>

      {loading && (
        <div className="reviews-state-card" role="status">
          <div className="reviews-spinner" aria-hidden="true" />
          <p>{t.loadingReviews}</p>
        </div>
      )}

      {!loading && error && (
        <div className="reviews-state-card reviews-state-card--error" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn--secondary reviews-retry-btn" onClick={fetchReviews}>
            {t.retryButton}
          </button>
        </div>
      )}

      {!loading && !error && rows.length === 0 && (
        <div className="reviews-state-card">
          <h3 className="reviews-state-card__title">{t.noReviewsTitle}</h3>
          <p>{t.noReviewsMessage}</p>
        </div>
      )}

      {!loading && !error && rows.length > 0 && (
        <>
          <div className="rating-hero-card">
            <div className="rating-hero-card__label">{t.overallAverageRating}</div>
            <div className="rating-hero-card__score-row">
              <span className="rating-hero-card__score">
                {formatScore(summary.overallAverage)}
              </span>
              <span className="rating-hero-card__max">/ 5.0</span>
            </div>
            <StarRatingDisplay score={summary.overallAverage} />
            <div className="rating-hero-card__meta">
              {tierKey && <span className="rating-tier-badge">{t[tierKey]}</span>}
              <span className="rating-hero-card__count">
                {t.basedOn} {summary.totalResponses} {responseCountLabel}
              </span>
            </div>
          </div>

          <div className="reviews-card">
            <h3 className="reviews-card__title">{t.categoryRatingsTitle}</h3>
            <div className="category-list">
              {summary.categoryAverages.map((cat) => (
                <div key={cat.id} className="category-row category-row--stars">
                  <span className="category-row__name">{cat.label[lang]}</span>
                  <div className="category-row__stars-wrap">
                    <StarRatingDisplay score={cat.average} size="sm" tone="light" />
                    <span className="category-row__score">{formatScore(cat.average)} / 5</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {summary.improvementPriorities.length > 0 && (
            <div className="reviews-card">
              <h3 className="reviews-card__title">{t.improvementPriorityTitle}</h3>
              <div className="priority-list">
                {summary.improvementPriorities.map((item) => (
                  <div key={item.value} className="priority-row">
                    <div className="priority-row__header">
                      <span>{translateStoredValue(item.value, 'improvement_area', lang)}</span>
                      <span className="priority-row__count">
                        {item.count} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="category-bar">
                      <div
                        className="category-bar__fill category-bar__fill--navy"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="reviews-card">
            <div className="reviews-list-header">
              <h3 className="reviews-card__title">{t.writtenReviewsTitle}</h3>
              <div className="reviews-filters">
                <select
                  className="reviews-filter-select"
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  aria-label={t.filterAllDepartments}
                >
                  <option value="ALL">{t.filterAllDepartments}</option>
                  {departmentOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt[lang]}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  className={`filter-chip${commentsOnly ? ' filter-chip--active' : ''}`}
                  onClick={() => setCommentsOnly((prev) => !prev)}
                >
                  {commentsOnly ? t.filterCommentsOnly : t.filterAllResponses}
                </button>
              </div>
            </div>

            {filteredRows.length === 0 ? (
              <p className="reviews-empty-filter">{t.noMatchingReviews}</p>
            ) : (
              <div className="review-items">
                {filteredRows.map((row, index) => {
                  const rowRating = computeResponseRating(row);
                  const timestamp = getRowTimestamp(row);
                  const deptLabel = translateStoredValue(row.department, 'department', lang);
                  const empLabel = translateStoredValue(row.employee_type, 'employee_type', lang);
                  const mealLabel = translateStoredValue(row.meal_type, 'meal_type', lang);
                  const satisfactionLabel = translateStoredValue(
                    row.overall_satisfaction,
                    'overall_satisfaction',
                    lang
                  );

                  return (
                    <article key={row.id ?? index} className="review-item">
                      <div className="review-item__top">
                        <div className="review-item__badges">
                          {deptLabel && <span className="meta-pill">{deptLabel}</span>}
                          {empLabel && <span className="meta-pill meta-pill--muted">{empLabel}</span>}
                          {mealLabel && <span className="meta-pill meta-pill--muted">{mealLabel}</span>}
                        </div>
                        {rowRating !== null && (
                          <span className="review-score-badge">
                            ★ {formatScore(rowRating)}
                          </span>
                        )}
                      </div>

                      <div className="review-item__sub">
                        {satisfactionLabel && (
                          <span>
                            {t.responseRatingLabel}: <strong>{satisfactionLabel}</strong>
                          </span>
                        )}
                        {timestamp && (
                          <span>
                            {t.submittedAtLabel}: {formatDateTime(timestamp, lang)}
                          </span>
                        )}
                      </div>

                      {row.new_food_items && row.new_food_items.trim() && (
                        <p className="review-comment">
                          <strong>{t.newFoodLabel}:</strong> {row.new_food_items.trim()}
                        </p>
                      )}
                      {row.biggest_problem && row.biggest_problem.trim() && (
                        <p className="review-comment">
                          <strong>{t.biggestProblemLabel}:</strong> {row.biggest_problem.trim()}
                        </p>
                      )}
                      {row.suggestions && row.suggestions.trim() && (
                        <p className="review-comment">
                          <strong>{t.suggestionsLabel}:</strong> {row.suggestions.trim()}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
