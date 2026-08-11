import { motion } from "framer-motion";
import { certifications } from "../../data/certifications";
import { CertificationCard } from "./CertificationCard";
import { fadeUp, staggerChildren } from "../../lib/motion";

export function Certifications() {
  return (
    <motion.section
      id="certifications"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren(0.1)}
      className="scroll-mt-24 relative py-16 md:py-20"
    >
      <div className="max-w-[760px] mx-auto px-6">
        <motion.p variants={fadeUp} className="eyebrow-accent">
          Certifications
        </motion.p>
        <motion.h2 variants={fadeUp} className="text-[1.5rem] font-semibold tracking-tight my-3 mb-9">
          Credentials
        </motion.h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((certification) => (
            <motion.div key={certification.name} variants={fadeUp}>
              <CertificationCard certification={certification} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
