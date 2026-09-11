import { motion } from "framer-motion";
import { site } from "../../data/site";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { TerminalReadout } from "../terminal/TerminalReadout";
import { SecurityBackground } from "./SecurityBackground";
import { fadeUp, blurReveal, staggerChildren } from "../../lib/motion";

export function Hero() {
  return (
    <section className="relative border-b border-border overflow-hidden pt-24 pb-20 md:pt-32 md:pb-24">
      <SecurityBackground />

      <motion.div
        initial="hidden"
        animate="show"
        variants={staggerChildren(0.12)}
        className="relative z-[2] max-w-[1080px] mx-auto px-6 grid gap-14 md:grid-cols-[1.15fr_1fr] items-center"
      >
        <div>
          <motion.p
            variants={fadeUp}
            className="font-mono text-xs tracking-[0.2em] text-accent mb-6 flex items-center gap-2.5"
          >
            <span className="w-5 h-px bg-accent shadow-[0_0_6px_rgba(94,234,212,0.35)]" />
            PENETRATION TESTER • BUG HUNTER
          </motion.p>

          <motion.h1
            variants={blurReveal}
            className="text-[2.6rem] sm:text-[3.4rem] md:text-[4.2rem] font-semibold tracking-tight leading-[1.02] mb-3"
          >
            0xD3bug
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-[480px] text-[1.1rem] md:text-[1.3rem] text-ink/85 font-medium leading-snug mb-6"
          >
            {site.tagline}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2.5 mb-7">
            <Badge active>{site.role}</Badge>
            <Badge active>{site.focus}</Badge>
            <Badge active>{site.specialization}</Badge>
          </motion.div>

          <motion.p variants={fadeUp} className="max-w-[440px] text-muted text-[15px] mb-8">
            {site.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-5 font-mono text-[11px] text-muted-dim mb-10"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-accent" />  Computer Science Student @ANU
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-accent" /> {site.availability.toLowerCase()}
            </span>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <Button href="/about" showArrow>
              About me
            </Button>
            <Button href="/contact" variant="ghost">
              Let's connect
            </Button>
          </motion.div>
        </div>

        <motion.div
          variants={blurReveal}
          className="relative rounded-xl border border-border-bright bg-gradient-to-b from-surface to-surface-2 overflow-hidden shadow-ambient"
        >
          <span className="corner-tick tl" />
          <span className="corner-tick tr" />
          <span className="corner-tick bl" />
          <span className="corner-tick br" />

          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-white/[0.015]">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-border-bright" />
              <span className="w-2 h-2 rounded-full bg-border-bright" />
              <span className="w-2 h-2 rounded-full bg-border-bright" />
            </div>
            <span className="font-mono text-[10px] tracking-wide text-muted-dim">SESSION_0x4F2A</span>
          </div>

          <div className="p-5 min-h-[220px]">
            <TerminalReadout />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
