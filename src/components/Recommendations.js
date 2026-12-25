import React from "react";
import { recommendations } from "@/data/recommendations";

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const Recommendations = () => {
  if (recommendations.length === 0) return null;
  return (
    <div className="my-64">
      <h2 className="font-bold text-8xl mb-32 w-full text-center xl:text-7xl lg:text-6xl md:text-5xl sm:text-4xl xs:text-[1.75rem] md:mb-16">
        Recommendations
      </h2>
      <ul className="grid grid-cols-2 gap-8 lg:grid-cols-1">
        {recommendations.map((r) => (
          <li
            key={r.author}
            className="flex flex-col justify-between rounded-2xl border border-solid border-dark bg-light p-8 dark:border-light dark:bg-dark xs:p-4"
          >
            <blockquote className="font-medium">&ldquo;{r.quote}&rdquo;</blockquote>
            <footer className="mt-6">
              <p className="font-bold">{r.author}</p>
              <p className="font-medium text-dark/75 dark:text-light/75">
                {r.authorTitle} · {r.date ? formatDate(r.date) : r.dateLabel}
              </p>
              {r.letterUrl && (
                <a
                  href={r.letterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-semibold text-primary underline underline-offset-2 dark:text-primaryDark"
                >
                  Read the full letter
                </a>
              )}
            </footer>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Recommendations;
