import { Link } from "react-router-dom";
import { useEventAvailability } from "../hooks/useEventAvailability.js";
import { formatDate } from "../utils/format.js";

export default function EventCard({ eventId }) {
  const { event, available, isFull } = useEventAvailability(eventId);
  if (!event) return null;
  return (
    <li className="card">
      <h2><Link to={`/events/${event.id}`}>{event.title}</Link></h2>
      <p>{formatDate(event.date)} · {event.location}</p>
      <p className={isFull ? "badge full" : "badge"}>
        {isFull ? "Full" : `${available} of ${event.capacity} places available`}
      </p>
    </li>
  );
}
