import { useRef } from "react";
import type { ReactNode, MouseEvent } from "react";
import clsx from "clsx";
import { useSupportsHover } from "../../hooks/useMediaState";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "a";
  href?: string;
}

export function GlowCard({ children, className, as = "div", href }: GlowCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const supportsHover = useSupportsHover();

  function onMove(e: MouseEvent) {
    if (!supportsHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  const cardClass = clsx(
    "group card-glow relative overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300",
    "hover:border-border-bright hover:-translate-y-0.5",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
    className
  );

  if (as === "a" && href) {
    return (
      <a
        ref={ref as unknown as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        onMouseMove={onMove}
        className={cardClass}
      >
        {children}
      </a>
    );
  }

  return (
    <div ref={ref} onMouseMove={onMove} className={cardClass}>
      {children}
    </div>
  );
}
