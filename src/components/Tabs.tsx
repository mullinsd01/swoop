"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type Tab = {
  name: string;
  tone: "yellow" | "sky" | "black" | "white";
  panel: ReactNode;
};

/**
 * Folder tabs. Arrow keys, Home and End move between them, and every panel stays
 * in the page so nothing is hidden from search or from find-in-page for long.
 */
export function Tabs({ label, tabs }: { label: string; tabs: readonly Tab[] }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function onKeyDown(event: KeyboardEvent) {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="tabs">
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="tab-list mx-auto max-w-7xl">
        {tabs.map((tab, index) => (
          <button
            key={tab.name}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            data-tone={tab.tone}
            onClick={() => setActive(index)}
            className="tab"
          >
            {tab.name}
          </button>
        ))}
      </div>

      <div className="tab-panels">
        {tabs.map((tab, index) => (
          <div
            key={tab.name}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            tabIndex={0}
            data-tone={tab.tone}
            data-name={tab.name}
            data-active={index === active}
            className={`tab-panel ${tab.tone === "black" ? "on-black" : ""}`}
          >
            {tab.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
