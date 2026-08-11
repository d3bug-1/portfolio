import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useSupportsHover, usePrefersReducedMotion } from "../../hooks/useMediaState";

type CursorVariant = "default" | "link" | "button" | "card";

const RING_SIZE: Record<CursorVariant, number> = {
  default: 26,
  link: 34,
  button: 42,
  card: 30,
};

export function CustomCursor() {
  const supportsHover = useSupportsHover();
  const reducedMotion = usePrefersReducedMotion();
  const active = supportsHover && !reducedMotion;

  const [variant, setVariant] = useState<CursorVariant>("default");
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 500, damping: 40, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (!active) return;

    document.body.classList.add("custom-cursor-active");

    function onMove(e: PointerEvent) {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    }

    function onOver(e: PointerEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('button:not([disabled]), [role="button"]')) {
        setVariant("button");
      } else if (target.closest(".card-glow, [data-cursor='card']")) {
        setVariant("card");
      } else if (target.closest("a, [role='link']")) {
        setVariant("link");
      } else {
        setVariant("default");
      }
    }

    function onLeaveWindow() {
      setVisible(false);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
    };
  }, [active, cursorX, cursorY]);

  if (!active) return null;

  const ringSize = RING_SIZE[variant];

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible ? 1 : 0, scale: variant === "button" ? 0.4 : 1 }}
        transition={{ opacity: { duration: 0.2 }, scale: { duration: 0.15 } }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full border border-accent/50"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          borderColor: variant === "card" ? "rgba(94,234,212,0.75)" : "rgba(94,234,212,0.4)",
          backgroundColor: variant === "card" ? "rgba(94,234,212,0.06)" : "rgba(94,234,212,0)",
        }}
        transition={{
          width: { type: "spring", stiffness: 380, damping: 28 },
          height: { type: "spring", stiffness: 380, damping: 28 },
          opacity: { duration: 0.2 },
          default: { duration: 0.2 },
        }}
      />
    </>
  );
}
