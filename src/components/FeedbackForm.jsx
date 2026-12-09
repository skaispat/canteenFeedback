import { useState } from 'react';
import { questions, uiText, initialFormState } from '../config/formConfig';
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
      if (q.required && !formData[q.id].trim()) {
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

    const payload = {
      department: formData.department,
      employee_type: formData.employee_type,
      meal_type: formData.meal_type,
      food_taste: formData.food_taste,
      food_quality: formData.food_quality,
      food_quantity: formData.food_quantity,
      food_variety: formData.food_variety,
      canteen_cleanliness: formData.canteen_cleanliness,
      utensils_cleanliness: formData.utensils_cleanliness,
      drinking_water: formData.drinking_water,
      seating_arrangement: formData.seating_arrangement,
      food_timing: formData.food_timing,
      overall_satisfaction: formData.overall_satisfaction,
      improvement_area: formData.improvement_area,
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
            error={errors[question.id]}
            onChange={handleChange}
            selectPlaceholder={t.selectPlaceholder}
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
