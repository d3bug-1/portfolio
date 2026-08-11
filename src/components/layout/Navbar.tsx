import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import clsx from "clsx";
import { site } from "../../data/site";
import { useScrolled } from "../../hooks/useMediaState";
import { easeEntrance } from "../../lib/motion";

const links = [
  { to: "/", label: "Dashboard" },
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
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "bg-base/90 backdrop-blur-xl border-border shadow-[0_12px_32px_-20px_rgba(0,0,0,0.6)]"
          : "bg-base/50 backdrop-blur-md border-transparent"
      )}
    >
      <div
        className={clsx(
          "max-w-[1080px] mx-auto flex items-center justify-between px-6 transition-[padding] duration-300",
          scrolled ? "py-3" : "py-4"
        )}
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 font-mono text-sm font-medium text-ink hover:text-accent transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
        >
          <span className="relative w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_1px_rgba(94,234,212,0.35)]">
            <span className="absolute -inset-1 rounded-full border border-accent opacity-50 animate-pingSlow" />
          </span>
          {site.name} <span className="text-[10px] tracking-wide uppercase text-muted">/ {site.role}</span>
        </Link>

        <nav className="hidden sm:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                clsx(
                  "relative font-mono text-[13px] pb-1 transition-colors duration-200",
                  isActive ? "text-ink" : "text-muted hover:text-ink",
                  "after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-accent after:shadow-[0_0_6px_rgba(94,234,212,0.35)] after:transition-all after:duration-300",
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
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="sm:hidden w-11 h-11 flex items-center justify-center text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={closeMenu}
              className="sm:hidden fixed inset-x-0 top-[var(--nav-h,56px)] bottom-0 bg-base/70 backdrop-blur-sm"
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
              className="sm:hidden relative border-t border-border bg-base/95 backdrop-blur-xl overflow-hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: easeEntrance }}
            >
              <nav className="flex flex-col px-6 py-2">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      clsx(
                        "min-h-12 flex items-center gap-2.5 font-mono text-sm border-b border-border last:border-none transition-colors",
                        isActive ? "text-accent" : "text-muted hover:text-ink"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={clsx(
                            "w-1 h-1 rounded-full bg-accent transition-opacity",
                            isActive ? "opacity-100" : "opacity-0"
                          )}
                        />
                        {link.label}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
