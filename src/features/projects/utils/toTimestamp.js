function toTimestamp(dateStr) {
  if (!dateStr) return null;
  const normalized = /^\d{4}-\d{2}$/.test(dateStr) ? `${dateStr}-01` : dateStr;
  const time = Date.parse(normalized);
  return Number.isNaN(time) ? null : time;
}
export default toTimestamp;