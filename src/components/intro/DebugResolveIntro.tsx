import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { site } from "../../data/site";

const TARGET = site.name; // "0xD3bug"
const CHARS = Array.from(TARGET);
const HEX = "0123456789ABCDEF";

const LOCK_START_MS = 130;
const LOCK_STEP_MS = 80;
const SCRAMBLE_STEP_MS = 50;
const LINE_START_MS = 700;
const TRAVEL_START_MS = 860;
const HARD_CAP_MS = 1250;
const FONT_WAIT_CAP_MS = 200;
const SAFETY_TIMEOUT_MS = 1300;

interface GlyphSlot {
  left: number;
  width: number;
}

interface DebugResolveIntroProps {
  targetRef: RefObject<HTMLSpanElement | null>;
  onStartTravel: () => void;
  onFinish: () => void;
}

function randomHex(exclude?: string): string {
  let next = HEX[Math.floor(Math.random() * HEX.length)];
  if (next === exclude) {
    next = HEX[(HEX.indexOf(next) + 1) % HEX.length];
  }
  return next;
}

function initialScrambled(): string[] {
  return CHARS.map((ch) => randomHex(ch));
}

export function DebugResolveIntro({
  targetRef,
  onStartTravel,
  onFinish,
}: DebugResolveIntroProps) {
  const [phase, setPhase] = useState<"fadein" | "scramble" | "line" | "travel" | "fallback">(
    "fadein"
  );
  const [visibleChars, setVisibleChars] = useState<string[]>(initialScrambled);
  const [lockedCount, setLockedCount] = useState(0);
  const [wordmarkVisible, setWordmarkVisible] = useState(false);
  const [lineDrawn, setLineDrawn] = useState(false);
  const [lineFaded, setLineFaded] = useState(false);
  const [slots, setSlots] = useState<GlyphSlot[] | null>(null);
  const [travelTransform, setTravelTransform] = useState<string>("translate3d(0, 0, 0) scale(1)");
  const [backdropOpacity, setBackdropOpacity] = useState(1);

  const naturalRef = useRef<HTMLSpanElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const interruptedRef = useRef(false);
  const fallbackTriggeredRef = useRef(false);

  const finishImmediately = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onFinish();
  }, [onFinish]);

  const measureGlyphSlots = useCallback(() => {
    const el = naturalRef.current;
    if (!el || !el.firstChild || el.firstChild.nodeType !== Node.TEXT_NODE) return;
    const textNode = el.firstChild as Text;
    const parentRect = el.getBoundingClientRect();
    if (parentRect.width <= 0) return;

    const measured: GlyphSlot[] = [];
    for (let i = 0; i < CHARS.length; i++) {
      const range = document.createRange();
      range.setStart(textNode, i);
      range.setEnd(textNode, i + 1);
      const rect = range.getBoundingClientRect();
      measured.push({
        left: rect.left - parentRect.left,
        width: rect.width,
      });
    }
    setSlots(measured);
  }, []);

  useLayoutEffect(() => {
    measureGlyphSlots();
  }, [measureGlyphSlots]);

  useEffect(() => {
    let clickBlockerTimer: number | null = null;

    function blockNextClick(e: MouseEvent) {
      e.preventDefault();
      e.stopPropagation();
      window.removeEventListener("click", blockNextClick, true);
      if (clickBlockerTimer !== null) {
        window.clearTimeout(clickBlockerTimer);
        clickBlockerTimer = null;
      }
    }

    function onPointerDown(e: PointerEvent) {
      if (finishedRef.current) return;
      interruptedRef.current = true;
      e.preventDefault();
      e.stopPropagation();
      window.addEventListener("click", blockNextClick, true);
      clickBlockerTimer = window.setTimeout(() => {
        window.removeEventListener("click", blockNextClick, true);
      }, 450);
      finishImmediately();
    }

    function onKeyDown(e: KeyboardEvent) {
      if (finishedRef.current) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      interruptedRef.current = true;
      e.preventDefault();
      e.stopPropagation();
      finishImmediately();
    }

    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("keydown", onKeyDown, true);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("click", blockNextClick, true);
      if (clickBlockerTimer !== null) {
        window.clearTimeout(clickBlockerTimer);
      }
    };
  }, [finishImmediately]);

  useEffect(() => {
    let rafId = 0;
    let cancelled = false;
    const timers: number[] = [];

    const scheduleTimer = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
      return id;
    };

    const triggerFallbackFade = () => {
      if (finishedRef.current || fallbackTriggeredRef.current) return;
      fallbackTriggeredRef.current = true;
      setPhase("fallback");
      setBackdropOpacity(0);
      scheduleTimer(finishImmediately, 180);
    };

    const onResizeOrOrientation = () => {
      triggerFallbackFade();
    };

    window.addEventListener("resize", onResizeOrOrientation, { passive: true });
    window.addEventListener("orientationchange", onResizeOrOrientation, { passive: true });

    // Wait up to 200ms for fonts to finish loading inside the 1300ms budget
    const fontWait =
      typeof document !== "undefined" && "fonts" in document
        ? Promise.race([
            document.fonts.ready.catch(() => undefined),
            new Promise<void>((resolve) => scheduleTimer(resolve, FONT_WAIT_CAP_MS)),
          ])
        : Promise.resolve();

    fontWait.then(() => {
      if (!cancelled) {
        measureGlyphSlots();
      }
    });

    // Hard fail-open safety timeout in case tab is backgrounded or rAF stalls
    scheduleTimer(finishImmediately, SAFETY_TIMEOUT_MS);

    // Fade in scrambled characters on next frame (0-150ms)
    rafId = requestAnimationFrame(() => {
      if (cancelled) return;
      setWordmarkVisible(true);
    });

    const startTime = performance.now();
    let lastScrambleAt = startTime;
    let currentLocked = 0;
    let enteredScramble = false;
    let enteredLine = false;
    let enteredTravel = false;

    const tick = (now: number) => {
      if (cancelled || finishedRef.current || interruptedRef.current || fallbackTriggeredRef.current) {
        return;
      }

      const elapsed = now - startTime;

      // 150-750ms: lock characters left-to-right ~85ms apart, scramble unlocked ~50ms
      if (elapsed >= LOCK_START_MS && elapsed < LINE_START_MS) {
        if (!enteredScramble) {
          enteredScramble = true;
          setPhase("scramble");
        }
        const targetLocked = Math.min(
          CHARS.length,
          Math.floor((elapsed - LOCK_START_MS) / LOCK_STEP_MS) + 1
        );
        if (targetLocked > currentLocked) {
          currentLocked = targetLocked;
          setLockedCount(targetLocked);
        }
        if (now - lastScrambleAt >= SCRAMBLE_STEP_MS) {
          lastScrambleAt = now;
          setVisibleChars((prev) =>
            CHARS.map((ch, idx) => (idx < currentLocked ? ch : randomHex(prev[idx])))
          );
        }
      }

      // 750-900ms: lock all, draw 1px teal line left-to-right and fade
      if (elapsed >= LINE_START_MS && !enteredLine) {
        enteredLine = true;
        currentLocked = CHARS.length;
        setLockedCount(CHARS.length);
        setVisibleChars(CHARS);
        setPhase("line");
        requestAnimationFrame(() => {
          if (!cancelled) setLineDrawn(true);
        });
        scheduleTimer(() => {
          if (!cancelled) setLineFaded(true);
        }, 85);
      }

      // 900-1300ms: FLIP wordmark to Hero H1
      if (elapsed >= TRAVEL_START_MS && !enteredTravel) {
        enteredTravel = true;
        const firstEl = wordmarkRef.current;
        const lastEl = targetRef.current;
        if (!firstEl || !lastEl) {
          triggerFallbackFade();
          return;
        }
        const firstRect = firstEl.getBoundingClientRect();
        const lastRect = lastEl.getBoundingClientRect();
        const valid =
          firstRect.width > 0 &&
          firstRect.height > 0 &&
          lastRect.width > 0 &&
          lastRect.height > 0 &&
          lastRect.top >= -16 &&
          lastRect.bottom <= window.innerHeight + 16;

        if (!valid) {
          triggerFallbackFade();
          return;
        }

        const dx = lastRect.left + lastRect.width / 2 - (firstRect.left + firstRect.width / 2);
        const dy = lastRect.top + lastRect.height / 2 - (firstRect.top + firstRect.height / 2);
        const scale = lastRect.width / firstRect.width;

        onStartTravel();
        setPhase("travel");
        requestAnimationFrame(() => {
          if (cancelled || fallbackTriggeredRef.current) return;
          setTravelTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${scale})`);
          setBackdropOpacity(0);
        });
      }

      if (elapsed >= HARD_CAP_MS) {
        finishImmediately();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("resize", onResizeOrOrientation);
      window.removeEventListener("orientationchange", onResizeOrOrientation);
    };
  }, [finishImmediately, measureGlyphSlots, onStartTravel, targetRef]);

  const showNaturalText = phase === "line" || phase === "travel" || phase === "fallback";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-auto select-none"
    >
      {/* Solid overlay backdrop */}
      <div
        className="absolute inset-0 bg-base"
        style={{
          opacity: backdropOpacity,
          transition:
            phase === "travel"
              ? "opacity 360ms cubic-bezier(0.65, 0, 0.35, 1)"
              : phase === "fallback"
                ? "opacity 180ms ease-out"
                : undefined,
        }}
      />

      {/* Centered wordmark */}
      <div
        ref={wordmarkRef}
        className="relative z-[1]"
        style={{
          opacity: phase === "fallback" ? 0 : wordmarkVisible ? 1 : 0,
          transform: travelTransform,
          transformOrigin: "center center",
          transition:
            phase === "travel"
              ? "transform 370ms cubic-bezier(0.65, 0, 0.35, 1)"
              : phase === "fallback"
                ? "opacity 180ms ease-out"
                : "opacity 150ms ease-out",
        }}
      >
        <div className="relative text-[clamp(2.85rem,6.8vw,4.85rem)] font-sans font-semibold tracking-tight leading-[1.02] whitespace-nowrap">
          {/* Natural-kerned reference & handoff layer */}
          <span
            ref={naturalRef}
            className={showNaturalText ? "text-ink opacity-100" : "opacity-0"}
          >
            {TARGET}
          </span>

          {/* Fixed-slot scramble layer */}
          {!showNaturalText && (
            <span className="absolute inset-0 pointer-events-none" aria-hidden="true">
              {CHARS.map((ch, idx) => {
                const isLocked = idx < lockedCount;
                const slot = slots?.[idx];
                return (
                  <span
                    key={idx}
                    style={
                      slot
                        ? {
                            position: "absolute",
                            left: `${slot.left}px`,
                            width: `${slot.width}px`,
                            textAlign: "center",
                            transition: "color 120ms ease-out",
                          }
                        : {
                            display: "inline-block",
                            textAlign: "center",
                            transition: "color 120ms ease-out",
                          }
                    }
                    className={isLocked ? "text-ink" : "text-accent/70"}
                  >
                    {isLocked ? ch : visibleChars[idx]}
                  </span>
                );
              })}
            </span>
          )}

          {/* 1px teal line drawing left to right and fading */}
          <span
            className="pointer-events-none absolute left-0 right-0 -bottom-2.5 h-px bg-accent origin-left"
            style={{
              transform: lineDrawn ? "scaleX(1)" : "scaleX(0)",
              opacity: lineFaded ? 0 : phase === "line" ? 1 : 0,
              transition:
                "transform 120ms cubic-bezier(0.2, 0, 0, 1), opacity 90ms ease-out",
            }}
          />
        </div>
      </div>
    </div>
  );
}
