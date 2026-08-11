import { useRef } from "react";
import type { MouseEvent } from "react";
import clsx from "clsx";
import { FileBadge2, BadgeCheck, ShieldQuestion, ArrowRight } from "lucide-react";
import type { Certification } from "../../data/certifications";

export function CertificationCard({ certification }: { certification: Certification }) {
  const { name, category, credentialUrl } = certification;
  const ref = useRef<HTMLDivElement | null>(null);

  const isVerified = Boolean(credentialUrl);

  function onMove(e: MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={clsx(
        "group card-glow relative rounded-xl border bg-surface overflow-hidden transition-all duration-300",
        "hover:border-accent/50 hover:-translate-y-0.5",
        "border-border-bright"
      )}
    >
      <span className="corner-tick tl" />
      <span className="corner-tick tr" />
      <span className="corner-tick bl" />
      <span className="corner-tick br" />

      <div className="relative z-[1] p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted-dim">
            Certification
          </p>
          <span
            className={clsx(
              "inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase",
              isVerified ? "text-accent" : "text-muted-dim"
            )}
          >
            {isVerified ? <BadgeCheck size={12} /> : <ShieldQuestion size={12} />}
            {isVerified ? "Verified credential" : "Verification pending"}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-bright bg-surface-2 text-accent">
            <FileBadge2 size={19} strokeWidth={1.75} />
          </span>
          <div>
            <p className="text-[1.05rem] font-semibold tracking-tight text-ink">{name}</p>
            <p className="mt-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
              {category}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <p className="font-mono text-[9px] tracking-[0.12em] uppercase text-muted-dim">
            {isVerified ? "Credential ID on file" : "Awaiting credential link"}
          </p>

          {isVerified ? (
            <a
              href={credentialUrl}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] uppercase text-accent transition-colors hover:text-accent"
            >
              View credential
              <ArrowRight
                size={12}
                className="transition-transform duration-200 group-hover/link:translate-x-0.5"
              />
            </a>
          ) : (
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted-dim">
              Link pending
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
