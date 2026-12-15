import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../context/DataContext.jsx";
import { useDebounce } from "../hooks/useDebounce.js";
import ParticipantTable from "../components/ParticipantTable.jsx";
import { Loading, ErrorBox, Empty } from "../components/StatusMessages.jsx";

export default function ParticipantsPage() {
  const { events, participants, status, error, reload, updateParticipant, deleteParticipant } = useData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [eventFilter, setEventFilter] = useState("all");
  const [actionError, setActionError] = useState("");
  const q = useDebounce(search).trim().toLowerCase();

  const visible = useMemo(
    () =>
      participants
        .filter((p) => !q || p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q))
        .filter((p) => statusFilter === "all" || p.status === statusFilter)
        .filter((p) => eventFilter === "all" || p.eventId === Number(eventFilter))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [participants, q, statusFilter, eventFilter]
  );

  async function run(action) {
    setActionError("");
    try { await action(); } catch (err) { setActionError(err.message); }
  }
  const toggle = (p) =>
    run(() => updateParticipant(p.id, { status: p.status === "active" ? "cancelled" : "active" }));
  const remove = (p) => {
    if (window.confirm(`Delete ${p.name}?`)) run(() => deleteParticipant(p.id));
  };

  return (
    <section>
      <div className="page-head">
        <h1>Participants</h1>
        <Link to="/participants/new" className="button">New participant</Link>
      </div>

      {status === "loading" && <Loading text="Loading participants…" />}
      {status === "error" && <ErrorBox message={error} onRetry={reload} />}

      {status === "ready" && participants.length === 0 && (
        <Empty title="No participants yet">
          <Link to="/participants/new" className="button">Add a participant</Link>
        </Empty>
      )}

      {status === "ready" && participants.length > 0 && (
        <>
          <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="p-search">Search participants</label>
              <input id="p-search" type="search" value={search}
                onChange={(e) => setSearch(e.target.value)} placeholder="Name or email" />
            </div>
            <div className="field">
              <label htmlFor="p-event">Event</label>
              <select id="p-event" value={eventFilter} onChange={(e) => setEventFilter(e.target.value)}>
                <option value="all">All events</option>
                {events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="p-status">Status</label>
              <select id="p-status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </form>

          {actionError && <p role="alert" className="form-error">{actionError}</p>}
          <p aria-live="polite" className="count">{visible.length} participant{visible.length === 1 ? "" : "s"} shown</p>

          {visible.length === 0 ? (
            <Empty title="No participants match your search" />
          ) : (
            <ParticipantTable participants={visible} events={events} onToggle={toggle} onDelete={remove} />
          )}
        </>
      )}
    </section>
  );
}
