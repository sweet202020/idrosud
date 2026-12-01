"use client";
import { useEffect, useRef, useState } from "react";
import { motionChangeEvent, motionIsEnabled } from "@/lib/motion-preference";

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const reconcile = () => {
      if (!visible || document.hidden || !motionIsEnabled(preference.matches, document.documentElement.dataset.motion) || userPaused.current) element.pause();
      else void element.play().catch(() => setPaused(true));
    };
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      reconcile();
    }, { threshold: 0.05 }) : undefined;
    observer?.observe(element);
    preference.addEventListener("change", reconcile);
    window.addEventListener(motionChangeEvent, reconcile);
    document.addEventListener("visibilitychange", reconcile);
    reconcile();
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", reconcile);
      window.removeEventListener(motionChangeEvent, reconcile);
      document.removeEventListener("visibilitychange", reconcile);
      element.pause();
    };
  }, []);
  function toggle() {
    const element = video.current;
    if (!element) return;
    userPaused.current = !element.paused;
    if (element.paused) void element.play().catch(() => setPaused(true));
    else element.pause();
  }
  return (
    <div className="media media--wide hero-video">
      <video ref={video} autoPlay muted loop playsInline preload="metadata"
        onPause={() => setPaused(true)} onPlay={() => setPaused(false)}
        aria-label="Video del banner IDROSUD">
        <source src="/assets/videos/people-swimming-and-relaxing-in-outdoor-pool-79397-720.mp4" type="video/mp4" />
        Il tuo browser non supporta il video.
      </video>
      <button className="video-motion-toggle" type="button" onClick={toggle}
        aria-label={paused ? "Riproduci il video" : "Metti in pausa il video"}>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          {paused ? <path d="m7 4 9 6-9 6V4Z" fill="currentColor" /> : <path d="M7 4v12M13 4v12" stroke="currentColor" strokeWidth="2" />}
        </svg>
      </button>
    </div>
  );
}
