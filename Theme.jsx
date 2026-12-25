import React, { useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

export default function Theme() {
  const root = document.documentElement;
  const [dark, setDark] = useState(root.dataset.theme === "dark");
  const label = dark ? "Switch to light theme" : "Switch to dark theme";
  function toggle(event) {
    const el = event.currentTarget;
    const mode = dark ? "light" : "dark";
    function update() {
      root.dataset.theme = mode;
      document.querySelector("meta[name=theme-color]").content = dark
        ? "#ffffff"
        : "#091915";
      flushSync(() => setDark(!dark));
      try {
        localStorage.setItem("nawaz-theme", mode);
      } catch {}
    }
    if (root.classList.contains("still")) return update();
    if (!document.startViewTransition) {
      update();
      document.body.animate([{ opacity: 0.74 }, { opacity: 1 }], {
        duration: 320,
      });
      return;
    }
    const rect = el.getBoundingClientRect();
    const x = rect.left + rect.width / 2,
      y = rect.top + rect.height / 2;
    root.style.setProperty("--origin", x + "px " + y + "px");
    root.style.setProperty(
      "--radius",
      Math.ceil(
        Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)),
      ) + "px",
    );
    document.startViewTransition(update).ready.catch(() => {});
  }
  return (
    <button className="theme" onClick={toggle} title={label} aria-label={label}>
      <Sun />
      <Moon />
    </button>
  );
}
