import type { ReactNode } from "react";

/**
 * The signature swoop stroke, drawn under a key word. It scales with the text
 * and sits behind it, so descenders cross over the top.
 */
export function Underline({
  children,
  color = "var(--swoop)",
  className = "",
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={`swoop-underline relative isolate inline-block whitespace-nowrap ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 300 44"
        preserveAspectRatio="none"
        className="absolute -bottom-[0.16em] left-[-2%] -z-10 h-[0.4em] w-[104%] overflow-visible"
      >
        <path
          d="M7 15 C66 36 190 42 293 9"
          pathLength={1}
          strokeDasharray="1 2"
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
        />
      </svg>
      {children}
    </span>
  );
}
