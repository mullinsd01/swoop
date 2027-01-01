import { LogoMark } from "@/components/brand/Logo";
import { imageFrom } from "@/lib/brand-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Square corners: iOS cuts its own. */
export default function AppleIcon() {
  return imageFrom(<LogoMark square />, size);
}
