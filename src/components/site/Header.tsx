"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EyesFollow } from "@/components/brand/EyesFollow";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui";
import { navLinks, pilotCta, site } from "@/config";

export function Header() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!bar.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    // Zero height, so the first section starts at the very top of the page.
    <header className="sticky top-0 z-50 h-0">
      <div
        ref={bar}
        className="absolute inset-x-3 top-3 mx-auto max-w-[78rem] sm:inset-x-5 sm:top-4"
      >
        <div className="outline-chunky flex items-center gap-2 rounded-[1.5rem] bg-feather py-2 pr-2 pl-4 max-[22rem]:gap-1 max-[22rem]:pl-3 sm:pl-5">
          <Link
            href="/"
            aria-label={`${site.name}, home`}
            className="mr-auto flex min-h-11 items-center rounded-xl"
          >
            <EyesFollow className="block">
              <Logo className="h-8 w-auto max-[22rem]:h-7 sm:h-9" />
            </EyesFollow>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-11 items-center rounded-xl px-4 font-semibold hover:bg-sky"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ButtonLink href={pilotCta.href} size="small" className="md:ml-2">
            {pilotCta.label}
          </ButtonLink>

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-xl md:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <MenuIcon open={open} />
          </button>
        </div>

        <nav
          id="site-menu"
          aria-label="Menu"
          hidden={!open}
          className="menu-drop outline-chunky mt-2 rounded-[1.5rem] bg-feather p-3 md:hidden"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center rounded-2xl px-4 font-display text-2xl font-extrabold tracking-tight active:bg-sky"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

/** Two swoops that cross over when the menu opens. */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 28 28"
      className="menu-icon size-7"
      data-open={open}
      fill="none"
      stroke="#15161A"
      strokeWidth="4"
      strokeLinecap="round"
    >
      <path d="M4 9 C10 12 18 12 24 9" />
      <path d="M4 19 C10 22 18 22 24 19" />
    </svg>
  );
}
