import { useEffect, useRef } from "react";
import { useSupportsHover } from "../../hooks/useMediaState";

export function AmbientBackground() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const supportsHover = useSupportsHover();

  useEffect(() => {
    if (!supportsHover) return;
    function onMove(e: PointerEvent) {
      spotlightRef.current?.style.setProperty("--x", `${e.clientX}px`);
      spotlightRef.current?.style.setProperty("--y", `${e.clientY}px`);
    }
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [supportsHover]);

  return (
    <>
      <div ref={spotlightRef} className="spotlight-layer" aria-hidden="true" />
      <div className="scanline-layer" aria-hidden="true" />
    </>
  );
}
