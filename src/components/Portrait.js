import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import profilePic from "../../public/images/profile/abdelwahab.webp";

const bowl = "M67 23.167A36 36 0 1 0 67 76.833Z";

// The logo mark at portrait size: the photo fills the bowl of the "a", next to the cursor bar.
// Entrance (globals.css): the outline draws, then the bar travels across and reveals the photo behind it.
// Afterwards photo and bar follow the mouse at different depths.
const Portrait = ({ className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const follow = ({ pointerType, clientX, clientY }) => {
      if (pointerType !== "mouse") return;
      ref.current?.style.setProperty("--mx", (clientX / window.innerWidth) * 2 - 1);
      ref.current?.style.setProperty("--my", (clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Portrait of ${profile.name}`}
      className={`portrait relative aspect-[82.5/72] ${className}`}
    >
      <svg viewBox="7 14 82.5 72" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <clipPath id="bowl">
          <path d={bowl} />
        </clipPath>
        <path
          d={bowl}
          pathLength="1"
          clipPath="url(#bowl)"
          className="portrait-outline fill-none stroke-dark dark:stroke-light"
          strokeWidth="2"
        />
      </svg>
      <div className="portrait-photo absolute inset-0">
        <svg viewBox="7 14 82.5 72" className="h-full w-full" aria-hidden="true">
          <g clipPath="url(#bowl)">
            <image href={profilePic.src} x="1" y="9.5" width="80" height="80" className="portrait-face" />
          </g>
        </svg>
      </div>
      <div className="portrait-depth absolute inset-y-0 right-0 w-[20.61%]">
        <div className="portrait-bar h-full w-full bg-primaryDark" />
      </div>
    </div>
  );
};

export default Portrait;
