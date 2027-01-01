import { Logo } from "@/components/brand/Logo";
import { site } from "@/config";
import { imageFrom } from "@/lib/brand-image";

export const alt = `${site.name}. ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Passes under the logo without touching it, or its outline swallows the letters. */
const RIBBON = "M-70 300 C190 520 760 720 1280 330";

export default function OpenGraphImage() {
  return imageFrom(
    <svg viewBox="0 0 1200 630">
      <rect width="1200" height="630" fill="#FFD21F" />
      <g fill="none">
        <path d={RIBBON} stroke="#15161A" strokeWidth="92" />
        <path d={RIBBON} stroke="#FFFFFF" strokeWidth="70" />
      </g>
      <svg x="140" y="100" width="920" height="282" viewBox="0 0 1030 316">
        <Logo />
      </svg>
    </svg>,
    size,
  );
}
