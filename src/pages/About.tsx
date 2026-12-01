import { AboutSection } from "../components/about/AboutSection";
import { Overview } from "../components/about/Overview";
import { Certifications } from "../components/certifications/Certifications";
import { Toolkit } from "../components/tools/Toolkit";
import { usePageMeta } from "../hooks/usePageMeta";
import { site } from "../data/site";

export function About() {
  usePageMeta(site.meta.titleAbout, site.meta.description);
  return (
    <>
      <AboutSection />
      <Overview />
      <Certifications />
      <Toolkit />
    </>
  );
}
