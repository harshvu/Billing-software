// Today's date in India as YYYY-MM-DD (for example 2026-11-14).
// The server clock runs in UTC, so a plain "today" would still be yesterday in India for the
// first 5.5 hours of each Indian day. This reads the date in Indian time instead.

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

function indianDateString(now = new Date()) {
  return new Date(now.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

module.exports = { indianDateString };
