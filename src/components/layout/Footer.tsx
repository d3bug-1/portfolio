import { Link } from "react-router-dom";
import { site } from "../../data/site";
import { profiles } from "../../data/profiles";
import { PlatformIcon } from "../profiles/PlatformIcon";
import { Container } from "../ui/Container";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border-subtle relative z-[3]">
      <Container className="py-8 flex flex-col lg:flex-row lg:flex-wrap items-start lg:items-center justify-between gap-4 text-[0.875rem] font-mono text-muted">
        <p>
          © {year} {site.name}. {site.footerNote}
        </p>
        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            to="/about"
            className="py-1.5 text-secondary hover:text-accent active:text-accent/80 transition-colors duration-fast ease-standard rounded"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="py-1.5 text-secondary hover:text-accent active:text-accent/80 transition-colors duration-fast ease-standard rounded"
          >
            Contact
          </Link>
          {profiles.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 inline-flex items-center gap-1.5 text-secondary hover:text-accent active:text-accent/80 transition-colors duration-fast ease-standard rounded"
            >
              <PlatformIcon logoKey={p.logoKey} size={14} />
              <span>{p.name}</span>
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
