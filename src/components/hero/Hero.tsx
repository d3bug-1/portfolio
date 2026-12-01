import type { RefObject } from "react";
import { motion } from "framer-motion";
import { site } from "../../data/site";
import { Button } from "../ui/Button";
import { TerminalReadout } from "../terminal/TerminalReadout";
import { SecurityBackground } from "./SecurityBackground";
import { Container } from "../ui/Container";
import { fadeUp, blurReveal, staggerChildren } from "../../lib/motion";

interface HeroProps {
  titleRef?: RefObject<HTMLSpanElement | null>;
  hideTitle?: boolean;
  skipMotion?: boolean;
}

export function Hero({ titleRef, hideTitle = false, skipMotion = false }: HeroProps) {
  return (
    <section className="relative border-b border-border-subtle overflow-hidden py-14 sm:py-16 md:py-20">
      <SecurityBackground />

      <Container>
        <motion.div
          initial={skipMotion ? false : "hidden"}
          animate="show"
          variants={staggerChildren(0.1)}
          className="relative z-[2] grid gap-12 lg:gap-16 md:grid-cols-[1.15fr_0.95fr] items-center"
        >
          <div className="min-w-0">
            <motion.p
              variants={fadeUp}
              className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-accent mb-4 flex items-center gap-2.5"
            >
              <span aria-hidden="true" className="w-5 h-px shrink-0 bg-accent shadow-[0_0_6px_rgba(94,234,212,0.35)]" />
              <span>
                {site.role} • {site.roleSecondary}
              </span>
            </motion.p>

            <motion.h1
              variants={skipMotion ? undefined : blurReveal}
              className="text-[2.6rem] sm:text-[3.4rem] md:text-[4.2rem] font-semibold tracking-tight leading-[1.02] mb-6"
            >
              <span
                ref={titleRef}
                style={hideTitle ? { opacity: 0 } : undefined}
                className="inline-block"
              >
                {site.name}
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="max-w-[58ch] text-secondary text-[1rem] leading-[1.65] mb-6">
              {site.description}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="flex items-center gap-2.5 font-mono text-[0.875rem] text-secondary mb-8"
            >
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              <span>{site.education}</span>
            </motion.p>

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
            variants={skipMotion ? undefined : blurReveal}
            className="relative rounded-xl border border-border-bright bg-gradient-to-b from-surface to-surface-2 overflow-hidden shadow-ambient"
          >
            <span className="corner-tick tl" aria-hidden="true" />
            <span className="corner-tick tr" aria-hidden="true" />
            <span className="corner-tick bl" aria-hidden="true" />
            <span className="corner-tick br" aria-hidden="true" />

            <div className="min-h-[41px] flex items-center px-4 border-b border-border-subtle bg-white/[0.015]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-border-bright" />
                <span className="w-2 h-2 rounded-full bg-border-bright" />
                <span className="w-2 h-2 rounded-full bg-border-bright" />
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <TerminalReadout />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
