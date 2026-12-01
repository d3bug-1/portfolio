import { ArrowRight } from "lucide-react";
import { PlatformIcon } from "./PlatformIcon";
import type { Profile } from "../../data/profiles";

export function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <a
      href={profile.url}
      target="_blank"
      rel="noopener noreferrer"
      className="profile-card flex h-full flex-col items-start rounded-xl p-6"
    >
      <div className="flex w-full items-center justify-between gap-4">
        <span className="profile-card-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-bright bg-surface-2 text-secondary">
          <PlatformIcon logoKey={profile.logoKey} size={20} />
        </span>
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="profile-card-arrow shrink-0 text-muted"
        />
      </div>

      <p className="mt-5 text-[1rem] font-semibold tracking-tight text-ink leading-snug">
        {profile.name}
      </p>
      <p className="mt-1.5 text-[0.875rem] text-secondary leading-[1.5]">
        {profile.description}
      </p>
    </a>
  );
}
