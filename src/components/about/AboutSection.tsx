import { motion } from "framer-motion";
import clsx from "clsx";
import { aboutCopy, site } from "../../data/site";
import { fadeUp, staggerChildren } from "../../lib/motion";
import { Container } from "../ui/Container";

export function AboutSection() {
  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={staggerChildren(0.1)}
      className="scroll-mt-24 section-padding"
    >
      <Container className="grid grid-cols-1 gap-8 min-[900px]:grid-cols-12 min-[900px]:gap-8 items-start">
        <div className="min-[900px]:col-span-4 min-[900px]:pt-[2px]">
          <motion.div variants={fadeUp}>
            <p className="eyebrow-accent">Who Am I</p>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="text-[2rem] md:text-[2.25rem] font-semibold tracking-tight leading-[1.15] mt-3"
          >
            About {site.name}
          </motion.h1>
        </div>

        <div className="min-[900px]:col-start-5 min-[900px]:col-span-8 xl:col-start-6 xl:col-span-7 max-w-[66ch] min-[900px]:justify-self-end w-full space-y-5 text-[1.03125rem] leading-[1.7]">
          {aboutCopy.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              className={clsx(i === 0 ? "text-ink" : "text-secondary")}
            >
              {p}
            </motion.p>
          ))}
        </div>
      </Container>
    </motion.section>
  );
}
