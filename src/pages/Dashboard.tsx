import { Hero } from "../components/hero/Hero";
import { ProfileCards } from "../components/profiles/ProfileCards";
import { usePageMeta } from "../hooks/usePageMeta";
import { site } from "../data/site";

export function Dashboard() {
  usePageMeta(site.meta.titleHome, site.meta.description);
  return (
    <>
      <Hero />
      <ProfileCards />
    </>
  );
}
