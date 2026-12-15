import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "../api/client.js";
import { countActive } from "../utils/capacity.js";

const DataContext = createContext(null);

// json-server 0.x returns numeric ids, 1.x returns string ids: normalise to strings.
const normEvent = (e) => ({ ...e, id: String(e.id) });
const normParticipant = (p) => ({ ...p, id: String(p.id), eventId: String(p.eventId) });

export function DataProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | error | ready
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const [e, p] = await Promise.all([api.list("events"), api.list("participants")]);
      setEvents(e.map(normEvent));
      setParticipants(p.map(normParticipant));
      setStatus("ready");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Rule: active registrations cannot exceed capacity.
  function assertRoom(eventId, excludeId = null) {
    const event = events.find((e) => e.id === eventId);
    if (!event) throw new Error("Selected event does not exist.");
    if (countActive(participants, eventId, excludeId) >= event.capacity) {
      throw new Error(`"${event.title}" is full. Cancel a registration or increase capacity first.`);
    }
  }

  async function addEvent(data) {
    const created = normEvent(await api.create("events", data));
    setEvents((list) => [...list, created]);
    return created;
  }

  async function updateEvent(id, data) {
    const active = countActive(participants, id);
    if (data.capacity < active) {
      throw new Error(`Capacity cannot be below the ${active} active registrations.`);
    }
    const updated = normEvent(await api.update("events", id, data));
    setEvents((list) => list.map((e) => (e.id === id ? updated : e)));
  }

  async function deleteEvent(id) {
    const owned = participants.filter((p) => p.eventId === id);
    for (const p of owned) await api.remove("participants", p.id);
    await api.remove("events", id);
    setParticipants((list) => list.filter((p) => p.eventId !== id));
    setEvents((list) => list.filter((e) => e.id !== id));
  }

  async function addParticipant(data) {
    if (data.status === "active") assertRoom(data.eventId);
    const created = normParticipant(await api.create("participants", data));
    setParticipants((list) => [...list, created]);
  }

  async function updateParticipant(id, changes) {
    const current = participants.find((p) => p.id === id);
    const merged = { ...current, ...changes };
    if (merged.status === "active") assertRoom(merged.eventId, id);
    const updated = normParticipant(await api.update("participants", id, changes));
    setParticipants((list) => list.map((p) => (p.id === id ? updated : p)));
  }

  async function deleteParticipant(id) {
    await api.remove("participants", id);
    setParticipants((list) => list.filter((p) => p.id !== id));
  }

  const value = {
    events, participants, status, error, reload: load,
    addEvent, updateEvent, deleteEvent,
    addParticipant, updateParticipant, deleteParticipant,
  };
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used inside DataProvider");
  return ctx;
}
