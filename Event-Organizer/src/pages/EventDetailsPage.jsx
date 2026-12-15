import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../context/DataContext.jsx";
import { useEventAvailability } from "../hooks/useEventAvailability.js";
import ParticipantTable from "../components/ParticipantTable.jsx";
import { Loading, ErrorBox, Empty } from "../components/StatusMessages.jsx";
import { formatDate } from "../utils/format.js";

export default function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, status, error, reload, updateParticipant, deleteParticipant, deleteEvent } = useData();
  const { event, list, active, available, isFull } = useEventAvailability(Number(id));
  const [actionError, setActionError] = useState("");

  if (status === "loading") return <Loading text="Loading event…" />;
  if (status === "error") return <ErrorBox message={error} onRetry={reload} />;
  if (!event) {
    return (
      <Empty title="Event not found">
        <Link to="/">Back to events</Link>
      </Empty>
    );
  }

  async function run(action) {
    setActionError("");
    try {
      await action();
    } catch (err) {
      setActionError(err.message);
    }
  }

  const toggle = (p) =>
    run(() => updateParticipant(p.id, { status: p.status === "active" ? "cancelled" : "active" }));
  const removeParticipant = (p) => {
    if (window.confirm(`Delete ${p.name}?`)) run(() => deleteParticipant(p.id));
  };
  const removeEvent = () => {
    if (window.confirm(`Delete "${event.title}" and all its participants?`)) {
      run(async () => {
        await deleteEvent(event.id);
        navigate("/");
      });
    }
  };

  return (
    <section>
      <p><Link to="/">← All events</Link></p>
      <div className="page-head">
        <h1>{event.title}</h1>
        <div className="actions">
          <Link to={`/events/${event.id}/edit`} className="button secondary">Edit</Link>
          <button className="danger" onClick={removeEvent}>Delete</button>
        </div>
      </div>

      <dl className="details">
        <dt>Date</dt><dd>{formatDate(event.date)}</dd>
        <dt>Location</dt><dd>{event.location}</dd>
        <dt>Capacity</dt><dd>{event.capacity}</dd>
        <dt>Active registrations</dt><dd>{active}</dd>
        <dt>Available places</dt>
        <dd><strong className={isFull ? "full-text" : ""}>{available}</strong>{isFull && " (full)"}</dd>
        {event.description && (<><dt>About</dt><dd>{event.description}</dd></>)}
      </dl>

      <div className="page-head">
        <h2>Participants ({list.length})</h2>
        {isFull ? (
          <p className="badge full">Registration closed: event is full</p>
        ) : (
          <Link to={`/participants/new?eventId=${event.id}`} className="button">Add participant</Link>
        )}
      </div>

      {actionError && <p role="alert" className="form-error">{actionError}</p>}

      {list.length === 0 ? (
        <Empty title="No participants registered yet" />
      ) : (
        <ParticipantTable participants={list} events={events} onToggle={toggle} onDelete={removeParticipant} />
      )}
    </section>
  );
}
