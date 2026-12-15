import { useMemo } from "react";
import { useData } from "../context/DataContext.jsx";

// Returns an event, its participants, and the calculated available places.
export function useEventAvailability(eventId) {
  const { events, participants } = useData();
  return useMemo(() => {
    const event = events.find((e) => e.id === eventId);
    const list = participants.filter((p) => p.eventId === eventId);
    const active = list.filter((p) => p.status === "active").length;
    const available = event ? Math.max(0, event.capacity - active) : 0;
    return { event, list, active, available, isFull: Boolean(event) && available === 0 };
  }, [events, participants, eventId]);
}
