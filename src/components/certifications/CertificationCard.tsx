import { useRef } from "react";
import type { MouseEvent } from "react";
import clsx from "clsx";
import { FileBadge2, BadgeCheck, ArrowRight } from "lucide-react";
import type { Certification } from "../../data/certifications";
import { useSupportsHover } from "../../hooks/useMediaState";

export function CertificationCard({ certification }: { certification: Certification }) {
  const { name, fullName, issuer, category, status, credentialUrl } = certification;
  const ref = useRef<HTMLDivElement | null>(null);
  const supportsHover = useSupportsHover();

  const isEarned = status === "earned";

  function onMove(e: MouseEvent) {
    if (!isEarned || !supportsHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={isEarned ? onMove : undefined}
      className={clsx(
        "relative flex h-full flex-col rounded-xl border overflow-hidden",
        isEarned
          ? "group card-glow border-border-bright bg-surface transition-[border-color,transform] duration-base ease-standard hover:border-accent/55 hover:-translate-y-0.5"
          : "border-dashed border-border bg-surface/75"
      )}
    >
      {isEarned && (
        <>
          <span className="corner-tick tl" aria-hidden="true" />
          <span className="corner-tick tr" aria-hidden="true" />
          <span className="corner-tick bl" aria-hidden="true" />
          <span className="corner-tick br" aria-hidden="true" />
        </>
      )}

      <div className="relative z-[1] flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-muted">
            Certification
          </p>
          {isEarned ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] tracking-[0.06em] uppercase text-accent">
              <BadgeCheck size={14} aria-hidden="true" />
              Verified Credential
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] tracking-[0.06em] uppercase text-secondary">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              In Progress
            </span>
          )}
        </div>

        <div className="mt-5 flex items-start gap-4">
          <span
            className={clsx(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border bg-surface-2",
              isEarned ? "border-border-bright text-accent" : "border-border-subtle text-muted"
            )}
          >
            <FileBadge2 size={19} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-[1.125rem] font-semibold tracking-tight text-ink leading-snug">
              {name}
            </h3>
            <p className="mt-0.5 text-[0.875rem] text-secondary leading-snug">{fullName}</p>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-border-subtle pt-4">
          <div>
            <dt className="font-mono text-[0.75rem] tracking-[0.08em] uppercase text-muted">
              Issuer
            </dt>
            <dd className="mt-1 text-[0.875rem] text-ink">{issuer}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.75rem] tracking-[0.08em] uppercase text-muted">
              Focus
            </dt>
            <dd className="mt-1 text-[0.875rem] text-ink">{category}</dd>
          </div>
        </dl>

        {isEarned && credentialUrl && (
          <div className="mt-auto pt-5">
            <div className="border-t border-border-subtle pt-3 min-h-[44px] flex items-center">
              <a
                href={credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link w-full min-h-[44px] inline-flex items-center justify-between gap-2 font-mono text-[0.8125rem] tracking-[0.06em] uppercase text-accent hover:text-ink active:text-accent/80 transition-colors duration-fast ease-standard rounded"
              >
                <span>View Credential</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-base ease-standard group-hover/link:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
