// Trips run every day, so a booking is for a date. Dates and times are Bangladesh time (UTC+6).
const BANGLADESH_OFFSET_MS = 6 * 60 * 60 * 1000;
const MAX_DAYS_AHEAD = 60;
const DAY_MS = 24 * 60 * 60 * 1000;

const nowInBangladesh = () => new Date(Date.now() + BANGLADESH_OFFSET_MS).toISOString();

export const isDateText = (value: unknown): value is string =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

// True when the date is today or up to 60 days ahead.
export const isBookableDate = (date: string) => {
  const today = nowInBangladesh().slice(0, 10);
  const daysAhead = (Date.parse(date) - Date.parse(today)) / DAY_MS;
  return daysAhead >= 0 && daysAhead <= MAX_DAYS_AHEAD;
};

// "YYYY-MM-DD HH:mm" right now in Bangladesh. A trip whose "date departureTime" is later
// than this has not left yet. Plain text comparison works because both use the same format.
export const nowDepartureText = () => nowInBangladesh().slice(0, 16).replace("T", " ");

// True when the bus has already left on that date.
export const hasDeparted = (date: string, departureTime: string) => {
  const now = nowInBangladesh();
  return date === now.slice(0, 10) && departureTime <= now.slice(11, 16);
};
