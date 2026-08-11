import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Braces, Smartphone, Crosshair, Search, ShieldCheck, ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { securityProfile } from "../../data/overview";
import { easeEntrance } from "../../lib/motion";

function DomainNode(
  {
    icon: Icon,
    label,
    sublabel,
    emphasis,
    active,
    delay,
  }: {
    icon: LucideIcon;
    label: string;
    sublabel: string;
    emphasis?: boolean;
    active: boolean;
    delay: number;
  }
) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.94 }}
      animate={active ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.55, ease: easeEntrance, delay }}
      className="relative z-[1] flex flex-col items-center text-center gap-2.5"
    >
      <span
        className={
          "flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-lg border transition-colors " +
          (emphasis
            ? "border-accent/60 bg-accent/10 text-accent shadow-glow"
            : "border-border-bright bg-surface-2 text-muted")
        }
      >
        <Icon size={18} strokeWidth={1.75} />
      </span>
      <div>
        <p
          className={
            "font-mono text-[11px] tracking-[0.15em] uppercase " +
            (emphasis ? "text-accent" : "text-ink")
          }
        >
          {label}
        </p>
        <p className="mt-0.5 text-[10px] text-muted-dim hidden md:block">{sublabel}</p>
      </div>
    </motion.div>
  );
}

function FunnelStep({
  icon: Icon,
  label,
  active,
  delay,
  final,
}: {
  icon: LucideIcon;
  label: string;
  active: boolean;
  delay: number;
  final?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={active ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: easeEntrance, delay }}
      className={
        "flex items-center gap-2.5 rounded-full border px-4 py-2 md:px-5 md:py-2.5 whitespace-nowrap " +
        (final
          ? "border-accent/60 bg-accent/10 text-accent shadow-glow"
          : "border-border-bright bg-surface-2 text-muted")
      }
    >
      <Icon size={13} strokeWidth={2} className={final ? "text-accent" : "text-muted-dim"} />
      <span className="font-mono text-[10px] md:text-[11px] tracking-[0.1em] uppercase">
        {label}
      </span>
    </motion.div>
  );
}

export function SecurityFocusDiagram() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative py-2">
      {}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: easeEntrance }}
        className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted-dim mb-2"
      >
        Primary Focus
      </motion.p>

      <motion.h3
        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.65, ease: easeEntrance, delay: 0.05 }}
        className="text-[1.4rem] md:text-[1.7rem] font-bold tracking-tight text-ink drop-shadow-[0_0_22px_rgba(94,234,212,0.22)]"
      >
        {securityProfile.primaryFocus.toUpperCase()}
      </motion.h3>

      {}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.55, ease: easeEntrance, delay: 0.15 }}
        className="relative mt-6 rounded-xl border border-accent/20 px-5 pt-7 pb-6 md:px-8 md:pt-8 md:pb-7"
      >
        {}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
            aria-hidden="true"
          />
        </div>
        <span className="corner-tick tl" />
        <span className="corner-tick tr" />
        <span className="corner-tick bl" />
        <span className="corner-tick br" />

        <span className="absolute -top-[9px] left-4 md:left-6 bg-surface px-2 font-mono text-[9px] tracking-[0.15em] uppercase text-accent/80">
          Security Perimeter
        </span>

        <div className="relative grid grid-cols-3 gap-2 md:gap-6">
          {}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, ease: easeEntrance, delay: 0.55 }}
            className="absolute left-[16.6%] right-[16.6%] top-[22px] md:top-[24px] h-px bg-gradient-to-r from-accent/0 via-accent/45 to-accent/0 origin-center"
            aria-hidden="true"
          />

          <DomainNode icon={Globe} label="Web" sublabel="Application layer" active={inView} delay={0.25} />
          <DomainNode
            icon={Braces}
            label="API"
            sublabel="Interface layer"
            emphasis
            active={inView}
            delay={0.4}
          />
          <DomainNode icon={Smartphone} label="Mobile" sublabel="Device layer" active={inView} delay={0.55} />
        </div>
      </motion.div>

      {}
      <div className="relative mt-8">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: easeEntrance, delay: 0.7 }}
          className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted-dim mb-3"
        >
          Specialization
        </motion.p>

        <div className="flex flex-col md:flex-row md:flex-wrap md:items-center gap-2.5 md:gap-3">
          <FunnelStep icon={Crosshair} label={securityProfile.specialization[0]} active={inView} delay={0.8} />
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.85 }}
            className="text-muted-dim self-center md:self-auto"
          >
            <ChevronRight size={14} className="hidden md:block" />
            <ChevronRight size={14} className="md:hidden rotate-90" />
          </motion.div>
          <FunnelStep icon={Search} label={securityProfile.specialization[1]} active={inView} delay={0.9} />
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.95 }}
            className="text-muted-dim self-center md:self-auto"
          >
            <ChevronRight size={14} className="hidden md:block" />
            <ChevronRight size={14} className="md:hidden rotate-90" />
          </motion.div>
          <FunnelStep icon={ShieldCheck} label={securityProfile.primaryFocus} active={inView} delay={1.0} final />
        </div>
      </div>
    </div>
  );
}
