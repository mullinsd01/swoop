"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Marks its contents as settled once an entrance has finished, so the entrance
 * doesn't replay when someone comes back from another page.
 */
export function PlayOnce({
  after,
  className,
  style,
  children,
}: {
  after: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), after);
    return () => clearTimeout(timer);
  }, [after]);

  return (
    <div className={className} style={style} data-settled={settled}>
      {children}
    </div>
  );
}
