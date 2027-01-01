"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { logoEyes } from "./Logo";

const ARTWORK_WIDTH = 1030;
const SIDES = ["left", "right"] as const;

/**
 * Wraps a `Logo` and makes its pupils follow the cursor. Desktop only, never
 * with reduced motion, and the pupils can't leave the whites of the eyes.
 */
export function EyesFollow({
  tone = "light",
  className,
  children,
}: {
  tone?: keyof typeof logoEyes;
  className?: string;
  children: ReactNode;
}) {
  const wrapper = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = wrapper.current;
    const svg = node?.querySelector("svg");
    const hasCursor = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!node || !svg || reducedMotion || !hasCursor.matches) return;

    const eyes = logoEyes[tone];
    const current = [0, 0, 0, 0];
    const target = [0, 0, 0, 0];
    let frame = 0;

    const draw = () => {
      let moving = false;
      current.forEach((value, i) => {
        const next = value + (target[i] - value) * 0.22;
        moving ||= Math.abs(target[i] - next) > 0.05;
        current[i] = next;
      });
      SIDES.forEach((side, i) => {
        node.style.setProperty(`--look-${side}-x`, `${current[i * 2].toFixed(2)}px`);
        node.style.setProperty(`--look-${side}-y`, `${current[i * 2 + 1].toFixed(2)}px`);
      });
      frame = moving ? requestAnimationFrame(draw) : 0;
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const follow = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect();
      if (!box.width) return;
      const unit = ARTWORK_WIDTH / box.width;
      const x = (event.clientX - box.left) * unit;
      const y = (event.clientY - box.top) * unit;

      SIDES.forEach((_, i) => {
        const [eyeX, eyeY] = eyes.centres[i];
        const [restX, restY] = eyes.pupils[i];
        const dx = x - eyeX;
        const dy = y - eyeY;
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(eyes.reach, distance / 4);
        target[i * 2] = eyeX + (dx / distance) * reach - restX;
        target[i * 2 + 1] = eyeY + (dy / distance) * reach - restY;
      });
      wake();
    };

    const relax = () => {
      target.fill(0);
      wake();
    };

    window.addEventListener("pointermove", follow, { passive: true });
    document.documentElement.addEventListener("pointerleave", relax);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", relax);
      SIDES.forEach((side) => {
        node.style.removeProperty(`--look-${side}-x`);
        node.style.removeProperty(`--look-${side}-y`);
      });
    };
  }, [reducedMotion, tone]);

  return (
    <span ref={wrapper} className={className}>
      {children}
    </span>
  );
}
