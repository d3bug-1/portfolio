import { site } from "../../data/site";

const ROWS = [
  { label: "NAME", value: site.name },
  { label: "ROLE", value: site.role },
  { label: "FOCUS", value: site.focus },
  { label: "LOCATION", value: site.location },
];

export function TerminalReadout({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "text-[0.8125rem]" : "text-[0.875rem]"}>
      <p className="font-mono text-accent">
        <span>$ </span>
        <span className="text-ink">whoami</span>
      </p>

      <dl className={compact ? "mt-3.5 space-y-2.5" : "mt-5 space-y-3"}>
        {ROWS.map((row) => (
          <div
            key={row.label}
            className="flex flex-col min-[430px]:flex-row min-[430px]:items-baseline gap-1 min-[430px]:gap-3 min-w-0"
          >
            <dt className="font-mono text-[0.75rem] tracking-[0.08em] text-muted w-[84px] shrink-0">
              {row.label}
            </dt>
            <dd className="font-mono text-ink min-w-0">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
