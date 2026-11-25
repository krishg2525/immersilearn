import { useState, useEffect } from "react";

// Global in-memory theme sync
let globalTheme = typeof window !== "undefined" 
  ? (localStorage.getItem("immersilearn-theme") || (document.documentElement.classList.contains("dark") ? "dark" : "light"))
  : "light";

const listeners = new Set();

function notifyListeners(newTheme) {
  globalTheme = newTheme;
  const root = document.documentElement;
  if (newTheme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  localStorage.setItem("immersilearn-theme", newTheme);
  listeners.forEach((listener) => listener(newTheme));
}

export function useTheme() {
  const [theme, setLocalTheme] = useState(globalTheme);

  useEffect(() => {
    // Initial sync
    setLocalTheme(globalTheme);

    const listener = (newTheme) => {
      setLocalTheme(newTheme);
    };

    listeners.add(listener);

    // Also observe class changes on documentElement as fallback
    const observer = new MutationObserver(() => {
      const isDarkNow = document.documentElement.classList.contains("dark");
      const derived = isDarkNow ? "dark" : "light";
      if (derived !== globalTheme) {
        notifyListeners(derived);
      }
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      listeners.delete(listener);
      observer.disconnect();
    };
  }, []);

  const setTheme = (newTheme) => {
    notifyListeners(newTheme);
  };

  const toggleTheme = () => {
    notifyListeners(globalTheme === "light" ? "dark" : "light");
  };

  return { theme, setTheme, toggleTheme, isDark: theme === "dark" };
}
