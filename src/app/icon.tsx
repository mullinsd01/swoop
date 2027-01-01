import { LogoMark } from "@/components/brand/Logo";
import { imageFrom } from "@/lib/brand-image";

const sizes = { small: 48, large: 192 } as const;
type IconName = keyof typeof sizes;

export function generateImageMetadata() {
  return Object.entries(sizes).map(([id, edge]) => ({
    id,
    size: { width: edge, height: edge },
    contentType: "image/png",
  }));
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const edge = sizes[(await id) as IconName];
  return imageFrom(<LogoMark />, { width: edge, height: edge });
}
