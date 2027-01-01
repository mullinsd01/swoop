import type { ComponentProps, ReactNode } from "react";

/** Small label that marks anything with sample data in it. Always visible. */
export function ExampleTag({
  children = "Example",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-magpie px-3 py-1 text-sm leading-tight font-bold whitespace-nowrap text-feather ${className}`}
    >
      {children}
    </span>
  );
}

type ButtonLook = {
  tone?: "yellow" | "white" | "sky";
  size?: "regular" | "small";
  faceClassName?: string;
};

export function ButtonLink({
  tone = "yellow",
  size = "regular",
  faceClassName = "",
  className = "",
  children,
  ...props
}: ButtonLook & ComponentProps<"a">) {
  return (
    <a className={`btn ${className}`} data-tone={tone} data-size={size} {...props}>
      <span className={`btn-face ${faceClassName}`}>{children}</span>
    </a>
  );
}

export function Button({
  tone = "yellow",
  size = "regular",
  faceClassName = "",
  className = "",
  children,
  ...props
}: ButtonLook & ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={`btn ${className}`}
      data-tone={tone}
      data-size={size}
      {...props}
    >
      <span className={`btn-face ${faceClassName}`}>{children}</span>
    </button>
  );
}
