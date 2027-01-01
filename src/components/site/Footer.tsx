import Link from "next/link";
import { EyesFollow } from "@/components/brand/EyesFollow";
import { Logo } from "@/components/brand/Logo";
import { navLinks, pilotCta, site } from "@/config";

const links = [...navLinks, pilotCta, { label: "Privacy", href: "/privacy" }];

export function Footer() {
  return (
    <footer className="on-black bg-magpie text-feather">
      <div className="container-page pt-16 pb-8 lg:pt-24">
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <p className="max-w-[12ch] font-display text-title font-extrabold text-swoop">
              {site.tagline}
            </p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-6 inline-flex min-h-11 items-center rounded-lg text-lead font-semibold break-words underline decoration-[3px] underline-offset-[6px]"
            >
              {site.contactEmail}
            </a>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6 md:justify-items-start">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-12 min-w-11 items-center rounded-lg text-lg font-semibold decoration-[3px] underline-offset-[6px] hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <EyesFollow tone="black" className="mt-16 block lg:mt-24">
          <Logo tone="black" className="block h-auto w-full" />
        </EyesFollow>
        <p className="mt-8 font-medium">{site.madeIn}</p>
      </div>
    </footer>
  );
}
