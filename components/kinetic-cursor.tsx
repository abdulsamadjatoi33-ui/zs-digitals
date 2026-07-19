"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export function KineticCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dot.current || !ring.current || window.matchMedia("(pointer: coarse)").matches) return;
    gsap.set([dot.current, ring.current], { autoAlpha: 0 });
    const dotX = gsap.quickTo(dot.current, "x", { duration: 0.18, ease: "power3.out" });
    const dotY = gsap.quickTo(dot.current, "y", { duration: 0.18, ease: "power3.out" });
    const ringX = gsap.quickTo(ring.current, "x", { duration: 0.65, ease: "power3.out" });
    const ringY = gsap.quickTo(ring.current, "y", { duration: 0.65, ease: "power3.out" });

    const move = (event: PointerEvent) => {
      gsap.set([dot.current, ring.current], { autoAlpha: 1 });
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };
    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      ring.current?.classList.toggle("is-active", Boolean(target?.closest("a, button")));
    };
    const down = () => ring.current?.classList.add("is-down");
    const up = () => ring.current?.classList.remove("is-down");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerdown", down, { passive: true });
    document.addEventListener("pointerup", up, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", up);
    };
  }, []);

  return <div className="kinetic-cursor" aria-hidden="true"><div ref={ring} className="cursor-ring" /><div ref={dot} className="cursor-dot" /></div>;
}
