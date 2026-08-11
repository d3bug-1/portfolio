import { motion } from "framer-motion";
import { Globe, Smartphone, ShieldAlert } from "lucide-react";
import { expertise } from "../../data/skills";
import { tools } from "../../data/site";
import { GlowCard } from "../ui/GlowCard";
import { fadeUp, staggerChildren } from "../../lib/motion";

const icons = [Globe, Smartphone, ShieldAlert];

export function Expertise() {
  return (
    <motion.section
      id="expertise"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren(0.1)}
      className="scroll-mt-24 max-w-[720px] mx-auto px-6 py-16 md:py-20"
    >
      <motion.p variants={fadeUp} className="eyebrow-accent">Areas of Expertise</motion.p>
      <motion.h2 variants={fadeUp} className="text-[1.5rem] font-semibold tracking-tight my-3 mb-9">
        Capabilities
      </motion.h2>

      <div className="grid gap-5 sm:grid-cols-3">
        {expertise.map((category, i) => {
          const Icon = icons[i % icons.length];
          return (
            <motion.div key={category.title} variants={fadeUp}>
              <GlowCard className="p-6 h-full">
                <Icon size={18} className="text-accent mb-4 relative z-[1]" strokeWidth={1.5} />
                <p className="relative z-[1] font-mono text-[13px] uppercase tracking-wide text-accent mb-3.5">
                  {category.title}
                </p>
                <ul className="relative z-[1] space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="text-[13px] text-muted pl-3.5 relative">
                      <span className="absolute left-0 text-muted-dim">›</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>

      <motion.div variants={fadeUp} className="mt-14">
        <p className="eyebrow-accent">Tools</p>
        <div className="flex flex-wrap gap-2.5 mt-4">
          {tools.map((tool) => (
            <span
              key={tool}
              className="border border-border rounded-full px-3.5 py-1.5 font-mono text-xs text-muted hover:border-accent hover:text-accent transition-colors duration-200"
            >
              {tool}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
