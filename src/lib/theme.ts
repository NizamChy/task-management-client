import { useState } from "react";

// index.html sets the class before the first paint; this reads and flips it.
export const useTheme = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage is blocked: the choice lasts until the page is reloaded.
    }
    setDark(next);
  };

  return { dark, toggle };
};
