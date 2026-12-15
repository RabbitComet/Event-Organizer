import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../context/DataContext.jsx";
import EventForm from "../components/EventForm.jsx";
import { Loading, ErrorBox, Empty } from "../components/StatusMessages.jsx";

export default function EventFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { events, status, error, reload, addEvent, updateEvent } = useData();

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorBox message={error} onRetry={reload} />;

  const existing = isEdit ? events.find((e) => e.id === Number(id)) : null;
  if (isEdit && !existing) {
    return <Empty title="Event not found"><Link to="/">Back to events</Link></Empty>;
  }

  const initial = existing
    ? { ...existing, capacity: String(existing.capacity) }
    : { title: "", date: "", location: "", capacity: "", description: "" };

  async function save(data) {
    if (isEdit) {
      await updateEvent(existing.id, data);
      navigate(`/events/${existing.id}`);
    } else {
      const created = await addEvent(data);
      navigate(`/events/${created.id}`);
    }
  }

  return (
    <section>
      <h1>{isEdit ? "Edit event" : "New event"}</h1>
      <EventForm initial={initial} onSave={save} submitLabel={isEdit ? "Save changes" : "Create event"} />
    </section>
  );
}
