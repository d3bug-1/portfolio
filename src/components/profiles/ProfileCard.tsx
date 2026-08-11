import { ArrowRight } from "lucide-react";
import { GlowCard } from "../ui/GlowCard";
import { PlatformIcon } from "./PlatformIcon";
import type { Profile } from "../../data/profiles";

export function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <GlowCard as="a" href={profile.url} className="flex h-full items-center justify-between gap-4 p-5">
      <div className="flex items-center gap-4 relative z-[1] min-w-0">
        <span className="w-9 h-9 shrink-0 rounded-lg border border-border flex items-center justify-center text-muted">
          <PlatformIcon logoKey={profile.logoKey} size={16} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium">{profile.name}</p>
          <p className="text-xs text-muted mt-0.5 line-clamp-2">{profile.description}</p>
        </div>
      </div>
      <ArrowRight
        size={16}
        className="relative z-[1] shrink-0 text-muted-dim transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
      />
    </GlowCard>
  );
}
