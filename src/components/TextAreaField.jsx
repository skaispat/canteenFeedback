export default function TextAreaField({ question, lang, value, onChange, optionalLabel }) {
  const label = question.label[lang];

  return (
    <div className="field">
      <label className="field__label" htmlFor={question.id}>
        <span className="field__number">{question.number}.</span> {label}{' '}
        <span className="field__optional">{optionalLabel}</span>
      </label>

      <textarea
        id={question.id}
        name={question.id}
        className="field__textarea"
        rows={3}
        maxLength={500}
        value={value}
        onChange={(e) => onChange(question.id, e.target.value)}
      />
    </div>
  );
}
