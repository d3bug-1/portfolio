import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { securityProfile } from "../../data/overview";
import { fadeUp, staggerChildren } from "../../lib/motion";
import { usePrefersReducedMotion } from "../../hooks/useMediaState";
import { SecurityFocusDiagram } from "./SecurityFocusDiagram";

function useCountUp(target: number, active: boolean) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(reduced ? target : 0);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setValue(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.3,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [active, target, reduced]);

  return value;
}

function RankStat({
  target,
  format,
  label,
  sublabel,
  active,
  delay = 0,
}: {
  target: number;
  format: (n: number) => string;
  label: string;
  sublabel: string;
  active: boolean;
  delay?: number;
}) {
  const value = useCountUp(target, active);

  return (
    <motion.div variants={fadeUp} transition={{ delay }} className="relative">
      <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted-dim mb-2">
        {sublabel}
      </p>
      <p className="text-[2.5rem] md:text-[3.25rem] leading-none font-semibold tracking-tight text-ink drop-shadow-[0_0_18px_rgba(94,234,212,0.18)]">
        {format(value)}
      </p>
      <p className="mt-2 text-[13px] text-muted">{label}</p>
    </motion.div>
  );
}

function Divider() {
  return (
    <div className="relative flex items-center py-1">
      <span className="h-px flex-1 bg-border" />
      <span className="mx-3 h-1 w-1 rotate-45 border border-accent/50" aria-hidden="true" />
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export function Overview() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="overview"
      className="scroll-mt-24 border-y border-border bg-gradient-to-b from-white/[0.02] to-transparent py-16 md:py-20"
    >
      <motion.div
        ref={sectionRef}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerChildren(0.12)}
        className="max-w-[760px] mx-auto px-6"
      >
        <motion.p variants={fadeUp} className="eyebrow-accent">
          Overview
        </motion.p>
        <motion.h2 variants={fadeUp} className="text-[1.5rem] font-semibold tracking-tight my-3 mb-9">
          Security Profile
        </motion.h2>

        <motion.div
          variants={fadeUp}
          className="relative rounded-xl border border-border-bright bg-surface px-6 py-7 md:px-9 md:py-9 overflow-hidden"
        >
          <span className="corner-tick tl" />
          <span className="corner-tick tr" />
          <span className="corner-tick bl" />
          <span className="corner-tick br" />

          {}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, #fff 0px, #fff 1px, transparent 1px, transparent 3px)",
            }}
            aria-hidden="true"
          />

          {}
          <div className="relative flex items-center justify-between mb-8">
            <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted-dim">
              Security Profile
            </p>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] uppercase text-accent">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent animate-pingSlow" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {securityProfile.status}
            </div>
          </div>

          {}
          <div className="relative grid grid-cols-2 gap-6 md:gap-10">
            <RankStat
              target={securityProfile.ranking.tryhackme.value}
              format={(n) => `Top ${n.toLocaleString()}`}
              label={securityProfile.ranking.tryhackme.label}
              sublabel="TryHackMe"
              active={inView}
              delay={0.1}
            />
            <RankStat
              target={securityProfile.ranking.egypt.value}
              format={(n) => `#${n}`}
              label={securityProfile.ranking.egypt.label}
              sublabel="National Rank"
              active={inView}
              delay={0.25}
            />
          </div>

          <Divider />

          {}
          <motion.div variants={fadeUp}>
            <SecurityFocusDiagram />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
