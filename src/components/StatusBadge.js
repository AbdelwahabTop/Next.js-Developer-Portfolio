import React from "react";

// Labels and AA-contrast colours (light and dark) for each project status.
const STATUS = {
  live: { label: "Live", className: "bg-emerald-800 text-white dark:bg-emerald-300 dark:text-emerald-950" },
  internal: { label: "Internal", className: "bg-primary text-white dark:bg-primaryDark dark:text-dark" },
  "in-progress": { label: "In progress", className: "bg-amber-800 text-white dark:bg-amber-300 dark:text-amber-950" },
  archived: { label: "Archived", className: "bg-slate-700 text-white dark:bg-slate-300 dark:text-slate-900" },
};

const StatusBadge = ({ status, className = "" }) => {
  const entry = STATUS[status];
  if (!entry) return null;
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${entry.className} ${className}`}
    >
      {entry.label}
    </span>
  );
};

export default StatusBadge;
