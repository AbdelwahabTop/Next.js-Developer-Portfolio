import React, { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { profile } from "@/data/profile";

const AnimatedNumber = ({ value }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  useEffect(
    () =>
      springValue.on("change", (latest) => {
        if (ref.current && latest.toFixed(0) <= value) {
          ref.current.textContent = latest.toFixed(0);
        }
      }),
    [springValue, value]
  );

  return <span ref={ref}>0</span>;
};

const Achievements = () => (
  <div className="my-64">
    <h2 className="font-bold text-8xl mb-32 w-full text-center xl:text-7xl lg:text-6xl md:text-5xl sm:text-4xl xs:text-[1.75rem] md:mb-16">
      Achievements
    </h2>
    <ul className="grid grid-cols-2 gap-12 lg:grid-cols-1 md:gap-8">
      {profile.achievements.map((a) => (
        <li key={a.title} className="relative">
          <div className="absolute top-0 -right-3 -z-10 h-[103%] w-[101%] rounded-[2rem] rounded-br-3xl bg-dark dark:bg-light xs:-right-2 xs:h-[102%]" />
          <div className="flex h-full flex-col rounded-2xl border-2 border-solid border-dark bg-light p-8 dark:border-light dark:bg-dark xs:p-5">
            <span className="text-7xl font-bold text-primary dark:text-primaryDark md:text-6xl sm:text-5xl">
              <AnimatedNumber value={a.value} />
              {a.suffix}
            </span>
            <h3 className="mt-2 text-2xl font-bold sm:text-xl xs:text-lg">{a.title}</h3>
            <p className="mt-3 font-medium text-dark/75 dark:text-light/75 md:text-sm">{a.detail}</p>
            {a.estimate && (
              <span className="mt-4 text-xs font-semibold uppercase tracking-wide text-dark/50 dark:text-light/50">
                Estimate
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default Achievements;
