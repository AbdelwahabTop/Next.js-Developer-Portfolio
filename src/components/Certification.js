import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import AnimatedText from "./AnimatedText";
import LiIcon from "./LiIcon";
import { certifications } from "@/data/certifications";

const Details = ({ entry: { name, issuer, year, verifyUrl, description } }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[80%]"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <h2 className="font-bold text-2xl sm:text-xl xs:text-lg text-primary dark:text-primaryDark">
          {verifyUrl ? (
            <a
              href={verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-2"
            >
              {name}
            </a>
          ) : (
            name
          )}
        </h2>
        {(issuer || year) && (
          <span className="font-medium text-dark/75 dark:text-light/75 xs:text-sm">
            {[issuer, year].filter(Boolean).join(" | ")}
          </span>
        )}
        {description && (
          <p className="font-medium w-full md:text-sm mt-2">{description}</p>
        )}
      </motion.div>
    </li>
  );
};

const Certification = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (
    <div className="mb-64 md:mb-32">
      <AnimatedText text="Certifications" className="mb-16 lg:!text-7xl sm:mb-8 sm:!text-5xl xs:!text-4xl !leading-tight" />

      <div ref={ref} className="w-[75%] mx-auto relative lg:w-[90%] md:w-full">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-9 top-0 w-[4px] md:w-[2px] md:left-[30px] xs:left-[20px] h-full bg-dark  origin-top  dark:bg-primaryDark dark:shadow-3xl"
        />

        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          {certifications.map((entry) => (
            <Details key={entry.name} entry={entry} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Certification;
