import { useState, useCallback, useRef } from "react";
import type { MutableRefObject } from "react";

interface TiltState {
  x: number;
  y: number;
}

export function useTilt() {
  const elementRef: MutableRefObject<HTMLElement | null> = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState<TiltState>({ x: 0, y: 0 });

  const setRef = useCallback((el: HTMLElement | null) => {
    elementRef.current = el;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(hover: none)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return;
    }
    const el = elementRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    setTilt({ x: rotateX, y: rotateY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return {
    setRef,
    tilt,
    handleMouseMove,
    handleMouseLeave,
    style: {
      transformStyle: "preserve-3d" as const,
      transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
    },
  };
}
