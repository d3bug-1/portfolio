import { useRef, useState } from "react";
import type { ReactNode, MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { useSupportsHover } from "../../hooks/useMediaState";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "outline" | "solid" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
  showArrow?: boolean;
  className?: string;
}

export function Button({
  children,
  href,
  onClick,
  variant = "outline",
  type = "button",
  disabled,
  showArrow,
  className,
}: ButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const supportsHover = useSupportsHover();
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function onMove(e: MouseEvent) {
    if (!supportsHover || !ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setOffset({ x: relX, y: relY });
  }

  const base =
    "relative inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg font-mono text-[0.875rem] px-6 py-2.5 transition-[color,background-color,border-color,box-shadow] duration-base ease-standard active:scale-[0.98] active:duration-75 disabled:border-border disabled:text-muted disabled:bg-surface disabled:cursor-not-allowed disabled:shadow-none";
  const variants = {
    outline:
      "border border-accent-control text-accent hover:border-accent hover:bg-accent/10 hover:shadow-glow",
    solid: "border border-accent bg-accent text-base font-medium hover:bg-accent/90 hover:border-accent/90",
    ghost: "border border-border-control text-secondary hover:text-ink hover:border-accent/70 hover:bg-white/[0.03]",
  };

  const scale = pressed && !disabled ? 0.98 : 1;
  const style = {
    transform:
      !disabled && hovering
        ? `translateY(-1px) translate(${offset.x}px, ${offset.y}px) scale(${scale})`
        : !disabled && pressed
          ? `scale(${scale})`
          : undefined,
    transition: hovering ? "transform 120ms var(--ease-standard)" : "transform 200ms var(--ease-standard)",
  };

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          size={15}
          aria-hidden="true"
          className={clsx(
            "transition-transform duration-base ease-standard",
            hovering && "translate-x-0.5 -translate-y-0.5"
          )}
        />
      )}
    </>
  );

  const sharedProps = {
    className: clsx(base, variants[variant], className),
    style,
    onMouseEnter: () => !disabled && setHovering(true),
    onMouseMove: onMove,
    onMouseLeave: () => {
      setHovering(false);
      setPressed(false);
      setOffset({ x: 0, y: 0 });
    },
    onMouseDown: () => !disabled && setPressed(true),
    onMouseUp: () => setPressed(false),
  };

  if (href) {
    if (href.startsWith("/")) {
      return (
        <Link ref={ref as React.RefObject<HTMLAnchorElement>} to={href} {...sharedProps}>
          {content}
        </Link>
      );
    }

    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        {...sharedProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...sharedProps}
    >
      {content}
    </button>
  );
}
