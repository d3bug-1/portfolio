import { ContactSection } from "../components/contact/ContactSection";
import { usePageMeta } from "../hooks/usePageMeta";
import { site } from "../data/site";

export function Contact() {
  usePageMeta(site.meta.titleContact, site.meta.description);
  return <ContactSection />;
}
