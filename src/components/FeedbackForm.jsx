import { useState } from 'react';
import { questions, uiText, initialFormState, ALL_VALUE, VALUE_SEPARATOR, OTHER_VALUE, otherKey } from '../config/formConfig';
import { supabase } from '../lib/supabaseClient';
import DropdownField from './DropdownField';
import TextAreaField from './TextAreaField';
import SuccessMessage from './SuccessMessage';

const STATUS = {
  IDLE: 'idle',
  SUBMITTING: 'submitting',
  SUCCESS: 'success',
  ERROR: 'error',
};

export default function FeedbackForm({ lang }) {
  const t = uiText[lang];
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(STATUS.IDLE);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (id, value) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    questions.forEach((q) => {
      const v = formData[q.id];
      const empty = Array.isArray(v) ? v.length === 0 : !v.trim();
      if (q.required && empty) {
        nextErrors[q.id] = t.requiredError;
      } else if (q.single && v === OTHER_VALUE && !formData[otherKey(q.id)].trim()) {
        nextErrors[q.id] = t.requiredError;
      }
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === STATUS.SUBMITTING) return;

    setSubmitError('');

    if (!validate()) {
      setSubmitError(t.formIncompleteError);
      return;
    }

    setStatus(STATUS.SUBMITTING);

    const answer = (id) => {
      const q = questions.find((x) => x.id === id);
      const selected = formData[id];
      if (q.single) {
        return selected === OTHER_VALUE
          ? `${OTHER_VALUE}: ${formData[otherKey(id)].trim()}`
          : selected;
      }
      if (selected.length === q.options.length) return ALL_VALUE;
      return selected.join(VALUE_SEPARATOR);
    };

    const payload = {
      department: answer('department'),
      employee_type: answer('employee_type'),
      meal_type: answer('meal_type'),
      food_taste: answer('food_taste'),
      food_quality: answer('food_quality'),
      food_quantity: answer('food_quantity'),
      food_variety: answer('food_variety'),
      canteen_cleanliness: answer('canteen_cleanliness'),
      utensils_cleanliness: answer('utensils_cleanliness'),
      drinking_water: answer('drinking_water'),
      seating_arrangement: answer('seating_arrangement'),
      food_timing: answer('food_timing'),
      overall_satisfaction: answer('overall_satisfaction'),
      improvement_area: answer('improvement_area'),
      new_food_items: formData.new_food_items.trim() || null,
      biggest_problem: formData.biggest_problem.trim() || null,
      suggestions: formData.suggestions.trim() || null,
    };

    const { error } = await supabase.from('canteen_feedback').insert(payload);

    if (error) {
      console.error('Feedback submission failed:', error);
      setStatus(STATUS.ERROR);
      setSubmitError(t.genericError);
      return;
    }

    setStatus(STATUS.SUCCESS);
  };

  const handleSubmitAnother = () => {
    setFormData(initialFormState);
    setErrors({});
    setSubmitError('');
    setStatus(STATUS.IDLE);
  };

  if (status === STATUS.SUCCESS) {
    return <SuccessMessage lang={lang} t={t} onSubmitAnother={handleSubmitAnother} />;
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit} noValidate>
      {questions.map((question) =>
        question.type === 'select' ? (
          <DropdownField
            key={question.id}
            question={question}
            lang={lang}
            value={formData[question.id]}
            otherValue={formData[otherKey(question.id)]}
            error={errors[question.id]}
            onChange={handleChange}
            selectPlaceholder={t.selectPlaceholder}
            t={t}
          />
        ) : (
          <TextAreaField
            key={question.id}
            question={question}
            lang={lang}
            value={formData[question.id]}
            onChange={handleChange}
            optionalLabel={t.optionalLabel}
          />
        )
      )}

      {submitError && (
        <p className="form-banner form-banner--error" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        className="btn btn--primary"
        disabled={status === STATUS.SUBMITTING}
      >
        {status === STATUS.SUBMITTING ? t.submittingButton : t.submitButton}
      </button>
    </form>
  );
}
