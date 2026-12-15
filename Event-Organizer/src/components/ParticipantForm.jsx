import { useNavigate } from "react-router-dom";
import FormField from "./FormField.jsx";
import { useForm } from "../hooks/useForm.js";
import { useData } from "../context/DataContext.jsx";
import { validateParticipant } from "../utils/validation.js";

export default function ParticipantForm({ initial, onSave, submitLabel }) {
  const navigate = useNavigate();
  const { events } = useData();
  const { values, errors, submitError, submitting, handleChange, handleSubmit } =
    useForm(initial, validateParticipant);

  const submit = handleSubmit((v) =>
    onSave({
      name: v.name.trim(),
      email: v.email.trim(),
      eventId: Number(v.eventId),
      status: v.status,
    })
  );

  return (
    <form onSubmit={submit} noValidate>
      <FormField label="Full name" name="name" value={values.name} onChange={handleChange}
        error={errors.name} aria-required="true" autoComplete="name" />
      <FormField label="Email" name="email" type="email" value={values.email}
        onChange={handleChange} error={errors.email} aria-required="true" autoComplete="email" />
      <FormField label="Event" name="eventId" as="select" value={values.eventId}
        onChange={handleChange} error={errors.eventId} aria-required="true">
        <option value="">Select an event…</option>
        {events.map((e) => (
          <option key={e.id} value={e.id}>{e.title}</option>
        ))}
      </FormField>
      <FormField label="Registration status" name="status" as="select" value={values.status}
        onChange={handleChange}>
        <option value="active">Active</option>
        <option value="cancelled">Cancelled</option>
      </FormField>
      {submitError && <p role="alert" className="form-error">{submitError}</p>}
      <div className="actions">
        <button type="submit" disabled={submitting}>{submitting ? "Saving…" : submitLabel}</button>
        <button type="button" className="secondary" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );
}
