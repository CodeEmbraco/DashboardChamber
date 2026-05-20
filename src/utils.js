export const uid = () => Math.random().toString(36).slice(2,9);

export function getWeekNumber(date) {
  // ISO week number (1-53). Ajustable si quieres exactamente 1..52 fuerza.
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(),0,1));
  return Math.ceil((((d - yearStart) / 86400000) + 1)/7);
}

export function loadReservations() {
  const raw = localStorage.getItem("ch_reservations");
  return raw ? JSON.parse(raw) : null;
}
export function saveReservations(list) {
  localStorage.setItem("ch_reservations", JSON.stringify(list));
}
