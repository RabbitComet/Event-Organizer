import { Link } from "react-router-dom";

export default function ParticipantTable({ participants, events, onToggle, onDelete }) {
  const eventTitle = (id) => events.find((e) => e.id === id)?.title ?? "Unknown event";
  return (
    <div className="table-wrap">
      <table>
        <caption className="sr-only">Participants</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Event</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {participants.map((p) => (
            <tr key={p.id}>
              <td data-label="Name">{p.name}</td>
              <td data-label="Email">{p.email}</td>
              <td data-label="Event">
                <Link to={`/events/${p.eventId}`}>{eventTitle(p.eventId)}</Link>
              </td>
              <td data-label="Status">
                <span className={`pill ${p.status}`}>{p.status}</span>
              </td>
              <td data-label="Actions" className="row-actions">
                <Link to={`/participants/${p.id}/edit`} aria-label={`Edit ${p.name}`}>Edit</Link>
                <button className="secondary" onClick={() => onToggle(p)}>
                  {p.status === "active" ? "Cancel" : "Reactivate"}
                  <span className="sr-only"> registration for {p.name}</span>
                </button>
                <button className="danger" onClick={() => onDelete(p)}>
                  Delete<span className="sr-only"> {p.name}</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
