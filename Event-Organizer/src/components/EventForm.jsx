import { useNavigate } from "react-router-dom";
import FormField from "./FormField.jsx";
import { useForm } from "../hooks/useForm.js";
import { validateEvent } from "../utils/validation.js";

export default function EventForm({ initial, onSave, submitLabel }) {
  const navigate = useNavigate();
  const { values, errors, submitError, submitting, handleChange, handleSubmit } =
    useForm(initial, validateEvent);

  const submit = handleSubmit(async (v) => {
    await onSave({
      title: v.title.trim(),
      date: v.date,
      location: v.location.trim(),
      capacity: Number(v.capacity),
      description: v.description.trim(),
    });
  });

  return (
    <form onSubmit={submit} noValidate>
      <FormField label="Title" name="title" value={values.title} onChange={handleChange}
        error={errors.title} aria-required="true" />
      <FormField label="Date" name="date" type="date" value={values.date}
        onChange={handleChange} error={errors.date} aria-required="true" />
      <FormField label="Location" name="location" value={values.location}
        onChange={handleChange} error={errors.location} aria-required="true" />
      <FormField label="Capacity (places)" name="capacity" type="number" inputMode="numeric"
        min="1" value={values.capacity} onChange={handleChange} error={errors.capacity}
        aria-required="true" />
      <FormField label="Description" name="description" as="textarea" rows="3"
        value={values.description} onChange={handleChange} />
      {submitError && <p role="alert" className="form-error">{submitError}</p>}
      <div className="actions">
        <button type="submit" disabled={submitting}>{submitting ? "Saving…" : submitLabel}</button>
        <button type="button" className="secondary" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );
}
