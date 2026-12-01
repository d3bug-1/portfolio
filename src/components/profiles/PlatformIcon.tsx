import { SiTryhackme, SiHackthebox, SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import type { IconType } from "react-icons";
import type { Profile } from "../../data/profiles";

const ICONS: Record<Profile["logoKey"], IconType> = {
  tryhackme: SiTryhackme,
  hackthebox: SiHackthebox,
  github: SiGithub,
  linkedin: FaLinkedinIn,
};

export function PlatformIcon({ logoKey, size = 16 }: { logoKey: Profile["logoKey"]; size?: number }) {
  const Icon = ICONS[logoKey];
  return <Icon size={size} aria-hidden="true" />;
}
