export default function DropdownField({ question, lang, value, error, onChange, selectPlaceholder }) {
  const label = question.label[lang];

  return (
    <div className="field">
      <label className="field__label" htmlFor={question.id}>
        <span className="field__number">{question.number}.</span> {label}
        {question.required && <span className="field__required">*</span>}
      </label>

      <select
        id={question.id}
        name={question.id}
        className={`field__select${error ? ' field__select--error' : ''}`}
        value={value}
        onChange={(e) => onChange(question.id, e.target.value)}
      >
        <option value="">{selectPlaceholder}</option>
        {question.options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt[lang]}
          </option>
        ))}
      </select>

      {error && <p className="field__error">{error}</p>}
    </div>
  );
}
