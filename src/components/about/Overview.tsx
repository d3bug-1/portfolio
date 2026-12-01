import { motion } from "framer-motion";
import { securityProfile } from "../../data/overview";
import { fadeUp, staggerChildren } from "../../lib/motion";
import { Container } from "../ui/Container";

export function Overview() {
  const { ranking, portswigger } = securityProfile;

  return (
    <section
      id="overview"
      className="scroll-mt-24 border-y border-border-subtle bg-gradient-to-b from-white/[0.015] to-transparent section-padding"
    >
      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerChildren(0.1)}
        >
          <motion.div variants={fadeUp}>
            <p className="eyebrow-accent">Overview</p>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-[1.5rem] font-semibold tracking-tight mt-3 mb-8 md:mb-9"
          >
            Security Profile
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="rounded-xl border border-border bg-surface overflow-hidden"
          >
            <dl className="grid grid-cols-1 min-[900px]:grid-cols-[2fr_1fr] m-0">
              {/* TryHackMe group */}
              <div className="grid grid-cols-1 min-[481px]:grid-cols-2 divide-y min-[481px]:divide-y-0 min-[481px]:divide-x divide-border-subtle border-b min-[900px]:border-b-0 min-[900px]:border-r border-border-subtle">
                <div className="p-6 min-[900px]:p-8 flex flex-col">
                  <dt className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-muted mb-2.5">
                    {ranking.tryhackme.label}
                  </dt>
                  <dd className="text-[2.25rem] md:text-[2.75rem] lg:text-[3rem] leading-none font-semibold tracking-tight text-ink tabular-nums m-0">
                    {ranking.tryhackme.display}
                  </dd>
                  <dd className="mt-2.5 text-[0.875rem] text-secondary leading-snug m-0">
                    {ranking.tryhackme.caption}
                  </dd>
                </div>

                <div className="p-6 min-[900px]:p-8 flex flex-col">
                  <dt className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-muted mb-2.5">
                    {ranking.egypt.label}
                    <span className="sr-only"> in Egypt on TryHackMe</span>
                  </dt>
                  <dd className="text-[2.25rem] md:text-[2.75rem] lg:text-[3rem] leading-none font-semibold tracking-tight text-ink tabular-nums m-0">
                    {ranking.egypt.display}
                  </dd>
                  <dd className="mt-2.5 text-[0.875rem] text-secondary leading-snug m-0">
                    {ranking.egypt.caption}
                  </dd>
                </div>
              </div>

              {/* PortSwigger group */}
              <div className="p-6 min-[900px]:p-8 flex flex-col">
                <dt className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-muted mb-2.5">
                  {portswigger.label}
                </dt>
                <dd className="text-[2.25rem] md:text-[2.75rem] lg:text-[3rem] leading-none font-semibold tracking-tight text-ink tabular-nums m-0">
                  {portswigger.display}
                </dd>
                <dd className="mt-2.5 text-[0.875rem] text-secondary leading-snug m-0">
                  {portswigger.caption}
                </dd>
              </div>
            </dl>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
