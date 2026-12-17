import { useEffect, useRef, useState } from 'react';
import { OTHER_VALUE, otherKey } from '../config/formConfig';

export default function DropdownField(props) {
  return props.question.single ? <SingleSelect {...props} /> : <MultiSelect {...props} />;
}

function SingleSelect({ question, lang, value, otherValue, error, onChange, selectPlaceholder, t }) {
  const label = question.label[lang];
  const placeholder =
    question.id === 'department' ? t.otherDepartmentPlaceholder : t.otherPlaceholder;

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

      {value === OTHER_VALUE && (
        <input
          type="text"
          className={`field__select${error && !otherValue.trim() ? ' field__select--error' : ''}`}
          name={otherKey(question.id)}
          maxLength={100}
          placeholder={placeholder}
          value={otherValue}
          onChange={(e) => onChange(otherKey(question.id), e.target.value)}
          style={{ marginTop: '8px' }}
        />
      )}

      {error && <p className="field__error">{error}</p>}
    </div>
  );
}

function MultiSelect({ question, lang, value, error, onChange, selectPlaceholder, t }) {
  const label = question.label[lang];
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const allValues = question.options.map((o) => o.value);
  const allSelected = value.length === allValues.length;

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const toggleAll = () => onChange(question.id, allSelected ? [] : allValues);
  const toggleOne = (v) =>
    onChange(question.id, value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);

  const labelOf = (v) => question.options.find((o) => o.value === v)[lang];
  const summary = allSelected
    ? t.allOfAbove
    : value.length === 0
      ? selectPlaceholder
      : value.length <= 2
        ? value.map(labelOf).join(', ')
        : `${value.length} ${t.selectedCount}`;

  return (
    <div className="field" ref={ref}>
      <label className="field__label" id={`${question.id}-label`}>
        <span className="field__number">{question.number}.</span> {label}
        {question.required && <span className="field__required">*</span>}
      </label>

      <button
        type="button"
        id={question.id}
        className={`field__select multi__toggle${error ? ' field__select--error' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${question.id}-label`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={value.length ? '' : 'multi__placeholder'}>{summary}</span>
      </button>

      {open && (
        <div className="multi__panel" role="listbox" aria-multiselectable="true">
          <label className="multi__option multi__option--all">
            <input type="checkbox" checked={allSelected} onChange={toggleAll} />
            <span>{t.allOfAbove}</span>
          </label>
          {question.options.map((opt) => (
            <label key={opt.value} className="multi__option">
              <input
                type="checkbox"
                checked={value.includes(opt.value)}
                onChange={() => toggleOne(opt.value)}
              />
              <span>{opt[lang]}</span>
            </label>
          ))}
        </div>
      )}

      {error && <p className="field__error">{error}</p>}
    </div>
  );
}
