const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatMonth(value) {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

// formatPeriod("2024-04", "2026-12") -> "Apr 2024 – Dec 2026"; end "present" -> "Present"
export function formatPeriod(start, end) {
  return `${formatMonth(start)} – ${end === "present" ? "Present" : formatMonth(end)}`;
}
