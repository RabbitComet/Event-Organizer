const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEvent(v) {
  const e = {};
  if (!v.title.trim()) e.title = "Title is required.";
  if (!v.date) e.date = "Date is required.";
  if (!v.location.trim()) e.location = "Location is required.";
  if (String(v.capacity).trim() === "") {
    e.capacity = "Capacity is required.";
  } else {
    const n = Number(v.capacity);
    if (!Number.isInteger(n) || n < 1 || n > 10000) {
      e.capacity = "Capacity must be a whole number between 1 and 10000.";
    }
  }
  return e;
}

export function validateParticipant(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Name is required.";
  if (!v.email.trim()) e.email = "Email is required.";
  else if (!EMAIL.test(v.email.trim())) e.email = "Enter a valid email, e.g. name@example.com.";
  if (!v.eventId) e.eventId = "Choose an event.";
  return e;
}
