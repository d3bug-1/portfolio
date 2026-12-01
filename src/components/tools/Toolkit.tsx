import { motion } from "framer-motion";
import { Globe, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { toolkit, type ToolkitGroup } from "../../data/site";
import { fadeUp, staggerChildren } from "../../lib/motion";
import { Container } from "../ui/Container";

const GROUP_ICONS: Record<ToolkitGroup["id"], LucideIcon> = {
  web: Globe,
  mobile: Smartphone,
};

function ToolChipList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5 list-none p-0 m-0">
      {items.map((tool) => (
        <li
          key={tool}
          className="inline-flex items-center whitespace-nowrap rounded-lg border border-border-chip bg-surface-2 px-2 py-1.5 font-mono text-[0.8125rem] text-secondary cursor-default select-text"
        >
          {tool}
        </li>
      ))}
    </ul>
  );
}

function ToolkitCard({ group }: { group: ToolkitGroup }) {
  const Icon = GROUP_ICONS[group.id];

  return (
    <motion.div
      variants={fadeUp}
      className="rounded-xl border border-border bg-surface p-6 flex flex-col h-full"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-bright bg-surface-2 text-accent">
          <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h3 className="text-[1.125rem] font-semibold tracking-tight text-ink leading-snug">
          {group.title}
        </h3>
      </div>

      <div className="toolkit-card-body mt-5 pt-5 border-t border-border-subtle">
        <div
          className={
            group.layout === "grid"
              ? "toolkit-subgrid toolkit-subgrid--2x2"
              : "toolkit-subgrid"
          }
        >
          {group.subgroups.map((subgroup) => (
            <div key={subgroup.label} className="toolkit-subgroup flex flex-col">
              <h4 className="font-mono text-[0.75rem] leading-[1.4] tracking-[0.08em] uppercase text-muted mb-2.5">
                {subgroup.label}
              </h4>
              <ToolChipList items={subgroup.items} label={`${subgroup.label} tools`} />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Toolkit() {
  return (
    <motion.section
      id="tools"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={staggerChildren(0.1)}
      className="scroll-mt-24 border-t border-border-subtle bg-gradient-to-b from-white/[0.015] to-transparent section-padding"
    >
      <Container>
        <motion.div variants={fadeUp}>
          <p className="eyebrow-accent">Tools</p>
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="text-[1.5rem] font-semibold tracking-tight mt-3 mb-8 md:mb-9"
        >
          Toolkit
        </motion.h2>

        <div className="grid gap-6 min-[800px]:grid-cols-2 items-stretch">
          {toolkit.map((group) => (
            <ToolkitCard key={group.id} group={group} />
          ))}
        </div>
      </Container>
    </motion.section>
  );
}
