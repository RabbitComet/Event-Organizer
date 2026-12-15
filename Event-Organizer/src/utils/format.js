export function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString(undefined, { dateStyle: "medium" });
}
