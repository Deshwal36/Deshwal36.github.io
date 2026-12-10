import type { ComponentPropsWithoutRef, ReactNode } from "react";

export function Container({
  children,
  className = "",
  width = "standard",
}: {
  children: ReactNode;
  className?: string;
  width?: "standard" | "wide" | "reading";
}) {
  return <div className={`shell shell-${width} ${className}`}>{children}</div>;
}

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span className={`monogram ${className}`} aria-hidden="true">
      SD
    </span>
  );
}

export function ButtonLink({
  variant,
  ...props
}: ComponentPropsWithoutRef<"a"> & { variant: "primary" | "secondary" }) {
  return <a {...props} className={`button button-${variant}`} />;
}
