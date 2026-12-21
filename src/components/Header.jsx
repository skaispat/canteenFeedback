import { uiText } from '../config/formConfig';

export default function Header({ lang, onToggleLang, showReviews, onToggleReviews }) {
  const t = uiText[lang];

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__brand">
          <div className="app-header__logo" aria-hidden="true">
            SKA
          </div>
          <div className="app-header__titles">
            <h1 className="app-header__title">{t.titleLine1}</h1>
            <p className="app-header__subtitle">{t.titleLine2}</p>
          </div>
        </div>

        <div className="app-header__actions">
          <button
            type="button"
            className={`header-icon-btn${showReviews ? ' header-icon-btn--active' : ''}`}
            onClick={onToggleReviews}
            aria-label={showReviews ? t.backToForm : t.showReviewsButton}
            aria-pressed={showReviews}
            title={showReviews ? t.backToForm : t.showReviewsButton}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>

          <button
            type="button"
            className="lang-toggle"
            onClick={onToggleLang}
            aria-label="Switch language"
          >
            {t.langToggleLabel}
          </button>
        </div>
      </div>
    </header>
  );
}
