import { motion } from "framer-motion";
import { securityProfile } from "../../data/overview";
import { fadeUp, staggerChildren } from "../../lib/motion";

const stats = [
  {
    sublabel: "TryHackMe",
    value: securityProfile.ranking.tryhackme.display,
  },
  {
    sublabel: "Egypt",
    value: `#${securityProfile.ranking.egypt.value} in Egypt`,
  },
  {
    sublabel: "Primary Focus",
    value: securityProfile.primaryFocus,
  },
];

export function QuickOverview() {
  return (
    <motion.section
      id="overview"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren(0.08)}
      className="scroll-mt-24 relative py-14 md:py-16 border-y border-border"
    >
      <div className="max-w-[1080px] mx-auto px-6">
        <motion.p variants={fadeUp} className="eyebrow-accent">
          Quick Overview
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="relative mt-6 rounded-xl border border-border-bright bg-surface px-6 py-7 md:px-9 md:py-8 overflow-hidden"
        >
          <span className="corner-tick tl" />
          <span className="corner-tick tr" />
          <span className="corner-tick bl" />
          <span className="corner-tick br" />

          <div className="relative grid gap-6 sm:grid-cols-3 sm:divide-x sm:divide-border">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.sublabel}
                variants={fadeUp}
                transition={{ delay: i * 0.08 }}
                className="sm:px-6 first:pl-0"
              >
                <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted-dim mb-2">
                  {stat.sublabel}
                </p>
                <p className="text-[1.35rem] md:text-[1.55rem] font-semibold tracking-tight text-ink">
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
