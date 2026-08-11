import { site } from "../../data/site";

const ROWS = [
  { label: "NAME", value: site.name },
  { label: "ROLE", value: site.role },
  { label: "FOCUS", value: site.focus },
  { label: "LOCATION", value: site.location },
];

export function TerminalReadout({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "text-[12px]" : "text-[12.5px]"}>
      <p className="font-mono text-accent">
        <span>$ </span>
        <span className="text-ink">whoami</span>
      </p>

      <div className={compact ? "mt-3 space-y-2" : "mt-4 space-y-2.5"}>
        {ROWS.map((row) => (
          <div key={row.label} className="flex items-baseline gap-3">
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted-dim w-[70px] shrink-0">
              {row.label}
            </span>
            <span className="font-mono text-ink">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-border flex items-center gap-2 font-mono text-[10px] tracking-wide text-muted-dim">
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        STATUS · OPERATIONAL
      </div>
    </div>
  );
}
