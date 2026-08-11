import type { ReactNode } from "react";
import clsx from "clsx";

interface BadgeProps {
  children: ReactNode;
  active?: boolean;
  className?: string;
}

export function Badge({ children, active, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-200",
        active
          ? "border-accent text-accent"
          : "border-border text-muted hover:border-accent hover:text-accent",
        className
      )}
    >
      {children}
    </span>
  );
}
