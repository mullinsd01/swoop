import { ImageResponse } from "next/og";
import { Fragment, type ReactElement, type ReactNode } from "react";

/**
 * Turns one of our SVG components into plain SVG text. The image generator can't
 * render components nested inside an `<svg>`, and this keeps the favicon and
 * share image drawn by the same `Logo` and `LogoMark` the site uses.
 */
function toSvgText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (Array.isArray(node)) return node.map(toSvgText).join("");
  if (typeof node !== "object") return String(node);

  const { type, props } = node as ReactElement<Record<string, unknown>>;
  const children = props.children as ReactNode;
  if (type === Fragment) return toSvgText(children);
  if (typeof type === "function") {
    return toSvgText((type as (props: unknown) => ReactNode)(props));
  }

  const attributes = Object.entries(props)
    .filter(
      ([name, value]) =>
        !["children", "className", "style"].includes(name) &&
        (typeof value === "string" || typeof value === "number"),
    )
    .map(([name, value]) => {
      const attribute =
        name === "viewBox" ? name : name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
      return ` ${attribute}="${value}"`;
    })
    .join("");

  return `<${type}${attributes}>${toSvgText(children)}</${type}>`;
}

export function imageFrom(artwork: ReactElement, size: { width: number; height: number }) {
  const svg = toSvgText(artwork).replace(
    "<svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}"`,
  );
  const source = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element -- this is the image
    <img src={source} alt="" width={size.width} height={size.height} />,
    size,
  );
}
