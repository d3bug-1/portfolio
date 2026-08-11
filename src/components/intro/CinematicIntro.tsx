import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";

const FIELDS = [
  { label: "NAME", value: "Mohamed" },
  { label: "ROLE", value: "Penetration Tester" },
  { label: "FOCUS", value: "Offensive Security" },
  { label: "SPECIALIZATION", value: "Web & Mobile Security" },
] as const;

const COMMAND = "./about";
const SESSION_KEY = "cinematic-intro-seen";
const EASE = [0.22, 1, 0.36, 1] as const;

function readPrefersReducedMotion() {
  if (typeof window === "undefined") return false;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function Cursor({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-[7px] h-[1em] -mb-[1px] ml-1 bg-accent align-text-bottom animate-blink ${className}`}
    />
  );
}

function TypedText({
  text,
  speed = 34,
  delay = 0,
  onComplete,
  className,
}: {
  text: string;
  speed?: number;
  delay?: number;
  onComplete?: () => void;
  className?: string;
}) {
  const chars = Math.max(text.length, 1);
  const duration = chars * speed;
  const style = {
    display: "inline-block",
    overflow: "hidden",
    whiteSpace: "pre",
    verticalAlign: "bottom",
    width: 0,
    "--type-w": `${chars}ch`,
    animation: `intro-type ${duration}ms steps(${chars}, end) ${delay}ms forwards`,
  } as CSSProperties;
  return (
    <span className={className} style={style} onAnimationEnd={onComplete}>
      {text}
    </span>
  );
}

export function CinematicIntro({ onFinish }: { onFinish: () => void }) {
  const prefersReduced = useRef(readPrefersReducedMotion()).current;

  const [step, setStep] = useState(prefersReduced ? FIELDS.length : 0);
  const [showVerified, setShowVerified] = useState(prefersReduced);
  const [exiting, setExiting] = useState(false);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}
    setExiting(true);
  }, []);

  useEffect(() => {
    if (!prefersReduced) return;
    const t = window.setTimeout(finish, 500);
    return () => window.clearTimeout(t);
  }, [prefersReduced, finish]);

  function handleCommandDone() {
    window.setTimeout(() => setStep(1), 380);
  }

  function handleFieldDone(index: number) {
    window.setTimeout(() => {
      if (index + 1 < FIELDS.length) {
        setStep(index + 2);
      } else {
        setShowVerified(true);
        window.setTimeout(finish, 700);
      }
    }, 300);
  }

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {!exiting && (
        <motion.div
          key="cinematic-intro"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-base px-4"
          initial={{ opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.25, ease: EASE } }
              : {
                  opacity: 0,
                  scale: 1.03,
                  filter: "blur(16px)",
                  transition: { duration: 0.65, ease: EASE },
                }
          }
        >
          <div className="hero-grid-bg" aria-hidden="true" />

          <div
            className="relative w-full max-w-[520px] rounded-xl border border-border-bright bg-gradient-to-b from-surface to-surface-2 backdrop-blur-xl sm:backdrop-blur-xl shadow-ambient overflow-hidden"
          >
            <span className="corner-tick tl" />
            <span className="corner-tick tr" />
            <span className="corner-tick bl" />
            <span className="corner-tick br" />

            {}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.03]"
              aria-hidden="true"
              style={{
                background:
                  "repeating-linear-gradient(to bottom, #fff 0px, #fff 1px, transparent 1px, transparent 3px)",
              }}
            />

            <div className="relative flex items-center justify-between px-4 py-3 border-b border-border bg-white/[0.015]">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-border-bright" />
                <span className="w-2 h-2 rounded-full bg-border-bright" />
                <span className="w-2 h-2 rounded-full bg-border-bright" />
              </div>
              <span className="font-mono text-[10px] tracking-wide text-muted-dim">
                SESSION_0x4F2A
              </span>
            </div>

            <div className="relative px-5 py-8 sm:px-8 sm:py-10 font-mono text-[13px] sm:text-[14px] leading-relaxed">
              <p className="text-accent mb-7 sm:mb-9">
                <span>$ </span>
                {step === 0 && !prefersReduced ? (
                  <TypedText text={COMMAND} speed={55} onComplete={handleCommandDone} className="text-ink" />
                ) : (
                  <span className="text-ink">{COMMAND}</span>
                )}
                {step === 0 && !prefersReduced && <Cursor />}
              </p>

              <div className="space-y-5 sm:space-y-6">
                {FIELDS.map((field, i) => {
                  const fieldStep = i + 1;
                  const labelShown = prefersReduced || step >= fieldStep;
                  const isActive = !prefersReduced && step === fieldStep;
                  if (!labelShown) return null;

                  return (
                    <motion.div
                      key={field.label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="border-t border-border/60 pt-4 first:border-t-0 first:pt-0"
                    >
                      <p className="text-[10px] tracking-[0.25em] text-muted-dim mb-1.5">
                        {field.label}
                      </p>
                      <p className="text-ink text-[15px] sm:text-[16px]">
                        {isActive ? (
                          <TypedText text={field.value} delay={160} onComplete={() => handleFieldDone(i)} />
                        ) : (
                          <span>{field.value}</span>
                        )}
                        {isActive && <Cursor />}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {showVerified && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="mt-8 pt-4 border-t border-border/60 flex items-center gap-2 text-[11px] tracking-[0.15em] text-accent"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_rgba(94,234,212,0.5)]" />
                  IDENTITY VERIFIED
                  <Cursor />
                </motion.div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={finish}
            className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 font-mono text-[11px] tracking-[0.2em] text-muted-dim hover:text-accent transition-colors flex items-center gap-1.5"
          >
            SKIP <span aria-hidden="true">→</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
