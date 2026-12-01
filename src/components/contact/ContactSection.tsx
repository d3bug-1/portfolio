import { motion } from "framer-motion";
import { ContactForm } from "./ContactForm";
import { fadeUp, staggerChildren } from "../../lib/motion";
import { Container } from "../ui/Container";

export function ContactSection() {
  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren(0.1)}
      className="scroll-mt-24 section-padding"
    >
      <Container>
        <div className="max-w-[480px] mx-auto text-center">
          <motion.div variants={fadeUp} className="mb-3">
            <p className="eyebrow-accent">Contact</p>
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-[2rem] md:text-[2.25rem] font-semibold tracking-tight mb-3">
            Let's talk security.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-secondary text-[1rem] leading-[1.65] max-w-[44ch] mx-auto mb-8 text-balance-safe"
          >
            Have a security project, collaboration opportunity, or simply want to get in touch? I'd be happy to hear
            from you.
          </motion.p>

          <motion.div variants={fadeUp}>
            <ContactForm />
          </motion.div>
        </div>
      </Container>
    </motion.section>
  );
}
