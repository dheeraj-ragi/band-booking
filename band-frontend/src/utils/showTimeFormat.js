/**
 * Format API `show_time` (ISO datetime) for UI: weekday + time, and calendar date.
 * @param {string|number|Date|null|undefined} value
 * @returns {{ line1: string; line2: string } | null}
 */
export function formatShowSchedule(value) {
  if (value == null || value === "") return null;
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) {
    return { line1: String(value), line2: "" };
  }

  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(d);
  let time = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(d)
    .toLowerCase();
  time = time.replace(":00", "");

  const line1 = `${weekday}, ${time}`;
  const line2 = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);

  return { line1, line2 };
}

/** One line for compact spots (e.g. modals): "Thursday, 6 pm · Apr 29, 2026" */
export function formatShowScheduleOneLine(value) {
  const parts = formatShowSchedule(value);
  if (!parts) return "";
  return parts.line2 ? `${parts.line1} · ${parts.line2}` : parts.line1;
}
