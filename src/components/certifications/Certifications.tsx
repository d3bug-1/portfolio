import { motion } from "framer-motion";
import { certifications } from "../../data/certifications";
import { CertificationCard } from "./CertificationCard";
import { fadeUp, staggerChildren } from "../../lib/motion";
import { Container } from "../ui/Container";

export function Certifications() {
  return (
    <motion.section
      id="certifications"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren(0.1)}
      className="scroll-mt-24 relative section-padding"
    >
      <Container>
        <motion.div variants={fadeUp}>
          <p className="eyebrow-accent">Certifications</p>
        </motion.div>
        <motion.h2 variants={fadeUp} className="text-[1.5rem] font-semibold tracking-tight mt-3 mb-8 md:mb-9">
          Credentials
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2 items-stretch">
          {certifications.map((certification) => (
            <motion.div key={certification.name} variants={fadeUp} className="h-full">
              <CertificationCard certification={certification} />
            </motion.div>
          ))}
        </div>
      </Container>
    </motion.section>
  );
}
