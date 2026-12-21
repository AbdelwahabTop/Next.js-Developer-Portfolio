import { useCallback, useEffect, useState } from "react";

const preferDarkQuery = "(prefers-color-scheme: dark)";

const applyMode = (mode) =>
  document.documentElement.classList.toggle("dark", mode === "dark");

// Follows the stored choice, else the system setting. Only an explicit toggle is stored.
const useThemeSwitcher = () => {
  const [mode, setMode] = useState("");

  useEffect(() => {
    const mediaQuery = window.matchMedia(preferDarkQuery);

    const sync = () => {
      const stored = window.localStorage.getItem("theme");
      const next = stored ?? (mediaQuery.matches ? "dark" : "light");
      setMode(next);
      applyMode(next);
    };

    sync();
    mediaQuery.addEventListener("change", sync);
    return () => mediaQuery.removeEventListener("change", sync);
  }, []);

  const toggle = useCallback((next) => {
    window.localStorage.setItem("theme", next);
    setMode(next);
    applyMode(next);
  }, []);

  return [mode, toggle];
};

export default useThemeSwitcher;
