export default function SuccessMessage({ lang, t, onSubmitAnother }) {
  return (
    <div className="success-card" role="status">
      <div className="success-card__icon" aria-hidden="true">
        ✓
      </div>
      <h2 className="success-card__title">{t.successTitle}</h2>
      <p className="success-card__message">{t.successMessage}</p>
      <button type="button" className="btn btn--secondary" onClick={onSubmitAnother}>
        {t.submitAnother}
      </button>
    </div>
  );
}
