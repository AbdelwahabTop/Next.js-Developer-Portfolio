import React from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";

const Skills = () => {
  return (
    <>
      <h2 className="font-bold text-8xl mt-64 w-full text-center xl:text-7xl lg:text-6xl md:text-5xl sm:text-4xl xs:text-[1.75rem] md:mt-32">
        Skills
      </h2>
      <div
        className="w-full relative flex items-center justify-center rounded-full bg-circularLight py-24
      dark:bg-circularDark
      lg:bg-circularLightLg lg:dark:bg-circularDarkLg
      md:bg-circularLightMd md:dark:bg-circularDarkMd
      sm:bg-circularLightSm sm:dark:bg-circularDarkSm sm:py-12
      "
      >
        <div className="grid w-[70%] grid-cols-2 gap-x-12 gap-y-10 lg:w-[80%] md:w-[90%] sm:grid-cols-1">
          {skillGroups.map((group) => (
            <section key={group.area}>
              <h3 className="mb-3 text-xl font-bold text-primary dark:text-primaryDark">
                {group.area}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((name) => (
                  <motion.li
                    key={name}
                    className="rounded-full bg-dark px-4 py-1.5 font-semibold text-light shadow-dark dark:bg-light dark:text-dark md:text-sm"
                    whileHover={{ scale: 1.05 }}
                  >
                    {name}
                  </motion.li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
};

export default Skills;
