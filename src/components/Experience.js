import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import AnimatedText from "./AnimatedText";
import LiIcon from "./LiIcon";
import { experience } from "@/data/experience";
import { formatPeriod } from "@/lib/format";

const Details = ({ entry }) => {
  const { title, previousTitle, company, companyUrl, start, end, location, summary, highlights } = entry;
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-center justify-between md:w-[80%]"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <h2 className="font-bold text-2xl sm:text-xl xs:text-lg">
          {title}&nbsp;
          {companyUrl ? (
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary dark:text-primaryDark !text-xl"
            >
              @{company}
            </a>
          ) : (
            <span className="text-primary dark:text-primaryDark !text-xl">
              @{company}
            </span>
          )}
        </h2>
        <span className="font-medium text-dark/75 dark:text-light/75 xs:text-sm">
          {formatPeriod(start, end)}{location ? ` | ${location}` : ""}
        </span>
        {previousTitle && (
          <span className="block font-medium text-dark/75 dark:text-light/75 xs:text-sm">
            Joined as {previousTitle}
          </span>
        )}
        <p className="font-medium w-full md:text-sm">{summary}</p>
        {highlights?.length > 0 && (
          <ul className="mt-2 list-disc pl-5 font-medium md:text-sm">
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
      </motion.div>
    </li>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (
    <div className="mb-64 md:mb-32">
      <AnimatedText text="Experience" className="mb-16 lg:!text-7xl sm:mb-8 sm:!text-5xl xs:!text-4xl !leading-tight" />

      <div ref={ref} className="w-[75%] mx-auto relative lg:w-[90%] md:w-full">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-9 top-0 w-[4px] md:w-[2px] md:left-[30px] xs:left-[20px] h-full bg-dark  origin-top  dark:bg-primaryDark dark:shadow-3xl"
        />

        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          {experience
            .filter((entry) => !entry.hidden)
            .map((entry) => (
              <Details key={`${entry.company}-${entry.start}`} entry={entry} />
            ))}
        </ul>
      </div>
    </div>
  );
};

export default Experience;
