import { motion } from "framer-motion";
import { profiles } from "../../data/profiles";
import { ProfileCard } from "./ProfileCard";
import { fadeUp, staggerChildren } from "../../lib/motion";

export function ProfileCards() {
  return (
    <motion.section
      id="profiles"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren(0.08)}
      className="scroll-mt-24 relative z-[3] py-16 md:py-20"
    >
      <div className="max-w-[1080px] mx-auto px-6">
        <motion.p variants={fadeUp} className="eyebrow-accent">Find me on</motion.p>
        <motion.h2 variants={fadeUp} className="text-[1.5rem] font-semibold tracking-tight my-3 mb-9">
          Profiles
        </motion.h2>
        <div className="grid gap-4 sm:grid-cols-3 sm:auto-rows-fr items-stretch">
          {profiles.map((profile) => (
            <motion.div key={profile.name} variants={fadeUp} className="h-full">
              <ProfileCard profile={profile} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
