import { Link } from "react-router-dom";
import { site } from "../../data/site";
import { profiles } from "../../data/profiles";
import { PlatformIcon } from "../profiles/PlatformIcon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border relative z-[3]">
      <div className="max-w-[1080px] mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-[12.5px] font-mono text-muted-dim">
        <p>
          © {year} {site.name}. {site.footerNote}
        </p>
        <div className="flex gap-5">
          <Link to="/about" className="hover:text-accent transition-colors">About</Link>
          <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
          {profiles.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <PlatformIcon logoKey={p.logoKey} size={12} />
              {p.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
