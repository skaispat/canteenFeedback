import { uiText } from '../config/formConfig';

export default function Header({ lang, onToggleLang }) {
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

        <button
          type="button"
          className="lang-toggle"
          onClick={onToggleLang}
          aria-label="Switch language"
        >
          {t.langToggleLabel}
        </button>
      </div>
    </header>
  );
}
