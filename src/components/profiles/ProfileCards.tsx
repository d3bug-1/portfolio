import { motion } from "framer-motion";
import { profiles } from "../../data/profiles";
import { ProfileCard } from "./ProfileCard";
import { fadeUp, staggerChildren } from "../../lib/motion";
import { Container } from "../ui/Container";

export function ProfileCards() {
  return (
    <motion.section
      id="profiles"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren(0.08)}
      className="scroll-mt-24 relative z-[3] section-padding"
    >
      <Container>
        <motion.div variants={fadeUp}>
          <p className="eyebrow-accent">Find me on</p>
        </motion.div>
        <motion.h2 variants={fadeUp} className="text-[1.5rem] font-semibold tracking-tight mt-3 mb-8 md:mb-9">
          Profiles
        </motion.h2>
        <div className="grid gap-5 sm:grid-cols-2 min-[1200px]:grid-cols-4 sm:auto-rows-fr items-stretch">
          {profiles.map((profile) => (
            <motion.div key={profile.name} variants={fadeUp} className="h-full">
              <ProfileCard profile={profile} />
            </motion.div>
          ))}
        </div>
      </Container>
    </motion.section>
  );
}
