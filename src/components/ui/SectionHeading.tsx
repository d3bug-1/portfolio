import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";

interface SectionHeadingProps {
  eyebrow: string;
  title?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, className }: SectionHeadingProps) {
  return (
    <motion.div variants={fadeUp} className={className}>
      <p className="eyebrow-accent">{eyebrow}</p>
      {title && (
        <h2 className="mt-3 text-2xl md:text-[1.6rem] font-semibold tracking-tight leading-tight">
          {title}
        </h2>
      )}
    </motion.div>
  );
}
