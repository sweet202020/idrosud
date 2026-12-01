"use client";
import { useEffect, useState } from "react";
import { motionChangeEvent, motionIsEnabled } from "@/lib/motion-preference";

export function MotionPreference() {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  useEffect(() => {
    const root = document.documentElement;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    try {
      const saved = window.localStorage.getItem("idrosud-motion");
      if (saved === "enabled" || saved === "reduced") root.dataset.motion = saved;
    } catch { /* The system preference remains available without storage. */ }
    const update = () => setEnabled(motionIsEnabled(preference.matches, root.dataset.motion));
    preference.addEventListener("change", update);
    window.addEventListener(motionChangeEvent, update);
    update();
    window.dispatchEvent(new Event(motionChangeEvent));
    return () => {
      preference.removeEventListener("change", update);
      window.removeEventListener(motionChangeEvent, update);
    };
  }, []);
  function toggle() {
    const value = enabled ? "reduced" : "enabled";
    document.documentElement.dataset.motion = value;
    try { window.localStorage.setItem("idrosud-motion", value); } catch { /* Session choice still works. */ }
    window.dispatchEvent(new Event(motionChangeEvent));
  }
  return <button className="motion-preference" type="button" onClick={toggle}
    aria-label="Animazioni della pagina" aria-pressed={enabled === true}>
    
  </button>;
}
