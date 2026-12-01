import type { RefObject } from "react";
import { Hero } from "../components/hero/Hero";
import { ProfileCards } from "../components/profiles/ProfileCards";
import { usePageMeta } from "../hooks/usePageMeta";
import { site } from "../data/site";

interface DashboardProps {
  heroTitleRef?: RefObject<HTMLSpanElement | null>;
  hideHeroTitle?: boolean;
  skipHeroMotion?: boolean;
}

export function Dashboard({
  heroTitleRef,
  hideHeroTitle = false,
  skipHeroMotion = false,
}: DashboardProps) {
  usePageMeta(site.meta.titleHome, site.meta.description);
  return (
    <>
      <Hero
        titleRef={heroTitleRef}
        hideTitle={hideHeroTitle}
        skipMotion={skipHeroMotion}
      />
      <ProfileCards />
    </>
  );
}
