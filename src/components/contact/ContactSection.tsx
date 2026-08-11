import { motion } from "framer-motion";
import { ContactForm } from "./ContactForm";
import { fadeUp, staggerChildren } from "../../lib/motion";

export function ContactSection() {
  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren(0.1)}
      className="scroll-mt-24 max-w-[660px] mx-auto px-6 py-20 md:py-24 text-center"
    >
      <motion.div
        variants={fadeUp}
        className="inline-flex items-center gap-2 border border-border-bright bg-surface rounded-lg px-4 py-2.5 font-mono text-xs text-muted mb-9 shadow-[0_0_30px_-10px_rgba(94,234,212,0.2)]"
      >
        <span className="text-accent">SECURE CHANNEL</span>
        <span className="text-muted-dim">·</span>
        <span className="text-accent flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_rgba(94,234,212,0.35)]" />
          READY
        </span>
      </motion.div>

      <motion.p variants={fadeUp} className="eyebrow-accent mb-3">
        Contact
      </motion.p>
      <motion.h2 variants={fadeUp} className="text-[2rem] font-semibold tracking-tight mb-3.5">
        Let's talk security.
      </motion.h2>
      <motion.p variants={fadeUp} className="text-muted max-w-[440px] mx-auto mb-12">
        Have a security project, collaboration opportunity, or simply want to get in touch? I'd be happy to hear
        from you.
      </motion.p>

      <motion.div variants={fadeUp}>
        <ContactForm />
      </motion.div>
    </motion.section>
  );
}
