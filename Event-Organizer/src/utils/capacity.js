// A cancelled registration never occupies a place.
export function countActive(participants, eventId, excludeId = null) {
  return participants.filter(
    (p) => p.eventId === eventId && p.status === "active" && p.id !== excludeId
  ).length;
}
