"use client";
import { useEffect, useRef, useState } from "react";

/** Adds .in to the element when it scrolls into view. */
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return ref;
}

/** 0..1 progress of an element through the viewport (or through its own sticky length). */
export function useScrollProgress(mode = "sticky") {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const v = mode === "sticky" ? -r.top / (r.height - vh) : (vh - r.top) / (vh + r.height * 0.4);
      setP(Math.min(1, Math.max(0, v)));
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(calc); };
    calc(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [mode]);
  return [ref, p];
}

export function useCountdown(target) {
  const [t, setT] = useState(null);
  useEffect(() => {
    const tick = () => {
      const d = Math.max(0, new Date(target).getTime() - Date.now());
      setT({ days: Math.floor(d / 864e5), hours: Math.floor(d / 36e5) % 24, minutes: Math.floor(d / 6e4) % 60, seconds: Math.floor(d / 1e3) % 60 });
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, [target]);
  return t;
}
