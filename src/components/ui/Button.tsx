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
    if (!supportsHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setOffset({ x: relX, y: relY });
  }

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-lg font-mono text-sm px-7 py-3 transition-[color,background-color,border-color,box-shadow] duration-200 active:scale-[0.97] active:duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2";
  const variants = {
    outline:
      "border border-accent/35 text-accent hover:border-accent/70 hover:bg-accent/10 hover:shadow-glow",
    solid: "border border-accent bg-accent text-base hover:bg-accent/90 hover:border-accent/90",
    ghost: "border border-border text-muted hover:text-ink hover:border-border-bright",
  };

  const scale = pressed ? 0.97 : 1;
  const style = {
    transform: hovering
      ? `translateY(-2px) translate(${offset.x}px, ${offset.y}px) scale(${scale})`
      : pressed
        ? `scale(${scale})`
        : undefined,
    transition: hovering ? "transform 0.12s ease" : "transform 0.2s ease",
  };

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          size={15}
          className={clsx(
            "transition-transform duration-200",
            hovering && "translate-x-0.5 -translate-y-0.5"
          )}
        />
      )}
    </>
  );

  const sharedProps = {
    className: clsx(base, variants[variant], className),
    style,
    onMouseEnter: () => setHovering(true),
    onMouseMove: onMove,
    onMouseLeave: () => {
      setHovering(false);
      setPressed(false);
      setOffset({ x: 0, y: 0 });
    },
    onMouseDown: () => setPressed(true),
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
        rel={href.startsWith("http") ? "noreferrer" : undefined}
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
