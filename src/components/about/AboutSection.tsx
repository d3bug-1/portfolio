import { motion } from "framer-motion";
import { aboutCopy, identityPanel } from "../../data/site";
import { fadeUp, staggerChildren } from "../../lib/motion";

export function AboutSection() {
  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren(0.1)}
      className="scroll-mt-24 max-w-[760px] mx-auto px-6 pt-20 pb-16 grid gap-12 md:grid-cols-[1.3fr_1fr] items-start"
    >
      <div>
        <motion.p variants={fadeUp} className="eyebrow-accent">Who Am I</motion.p>
        <motion.h2 variants={fadeUp} className="text-[2rem] font-semibold tracking-tight my-4">
          About {identityPanel[0].value}
        </motion.h2>
        {aboutCopy.paragraphs.map((p, i) => (
          <motion.p key={i} variants={fadeUp} className="text-muted mb-4 leading-relaxed">
            {p}
          </motion.p>
        ))}
      </div>

      <motion.div
        variants={fadeUp}
        className="relative rounded-xl border border-border-bright bg-surface p-6 font-mono text-[13px]"
      >
        <span className="corner-tick tl" />
        <span className="corner-tick tr" />
        <span className="corner-tick bl" />
        <span className="corner-tick br" />
        <p className="text-[10px] tracking-[0.15em] text-muted-dim mb-4">IDENTITY_PANEL</p>
        <dl className="space-y-3">
          {identityPanel.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-4">
              <dt className="text-muted-dim text-[10px] uppercase tracking-wide">{row.label}</dt>
              <dd className="text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </motion.section>
  );
}
