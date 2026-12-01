import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import clsx from "clsx";
import { site } from "../../data/site";
import { useScrolled } from "../../hooks/useMediaState";
import { easeEntrance } from "../../lib/motion";
import { Container } from "../ui/Container";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Me" },
  { to: "/contact", label: "Contact" },
];

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled])';

export function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function updateHeight() {
      if (headerRef.current) {
        document.documentElement.style.setProperty("--nav-h", `${headerRef.current.offsetHeight}px`);
      }
    }
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [scrolled]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";

    const firstLink = menuRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    firstLink?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header
      ref={headerRef}
      className={clsx(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-base ease-standard",
        scrolled
          ? "bg-base/90 backdrop-blur-xl border-border-subtle shadow-[0_12px_32px_-20px_rgba(0,0,0,0.6)]"
          : "bg-base/60 backdrop-blur-md border-transparent"
      )}
    >
      <Container
        className={clsx(
          "flex items-center justify-between gap-4 transition-[padding] duration-base ease-standard",
          scrolled ? "py-3" : "py-4"
        )}
      >
        <Link
          to="/"
          aria-label={`${site.name} — ${site.role}, Home`}
          className="flex items-center gap-2.5 min-w-0 font-mono text-[0.875rem] font-medium text-ink hover:text-accent transition-colors duration-base ease-standard rounded py-0.5"
        >
          <span
            aria-hidden="true"
            className="relative w-1.5 h-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_6px_1px_rgba(94,234,212,0.35)]"
          >
            <span className="absolute -inset-1 rounded-full border border-accent opacity-50 animate-pingSlow" />
          </span>
          <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2 min-w-0">
            <span className="leading-tight">{site.name}</span>
            <span className="text-[0.75rem] tracking-[0.06em] uppercase text-secondary leading-tight">
              <span className="hidden sm:inline text-muted mr-2" aria-hidden="true">
                /
              </span>
              {site.role}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 shrink-0">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                clsx(
                  "relative font-mono text-[0.875rem] py-1.5 transition-colors duration-base ease-standard rounded",
                  isActive ? "text-ink" : "text-secondary hover:text-ink",
                  "after:absolute after:left-0 after:bottom-0 after:h-px after:bg-accent after:shadow-[0_0_6px_rgba(94,234,212,0.35)] after:transition-all after:duration-base after:ease-standard",
                  isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden w-11 h-11 shrink-0 flex items-center justify-center text-ink rounded-lg border border-transparent hover:border-border-control active:bg-white/[0.04] transition-colors duration-fast ease-standard"
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              tabIndex={-1}
              onClick={closeMenu}
              className="md:hidden fixed inset-x-0 top-[var(--nav-h,56px)] bottom-0 bg-base/75 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              id="mobile-menu"
              ref={menuRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="md:hidden relative border-t border-border-subtle bg-base/95 backdrop-blur-xl overflow-hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: easeEntrance }}
            >
              <Container as="nav" aria-label="Mobile navigation" className="flex flex-col py-2">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      clsx(
                        "min-h-12 flex items-center gap-2.5 font-mono text-[0.875rem] border-b border-border-subtle last:border-none transition-colors duration-fast ease-standard rounded",
                        isActive ? "text-accent" : "text-secondary hover:text-ink"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          aria-hidden="true"
                          className={clsx(
                            "w-1.5 h-1.5 rounded-full bg-accent transition-opacity duration-fast",
                            isActive ? "opacity-100" : "opacity-0"
                          )}
                        />
                        {link.label}
                      </>
                    )}
                  </NavLink>
                ))}
              </Container>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
