import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { usePlan } from "@/lib/plan-store";

const nav = [
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about-us", label: "About" },
  { to: "/contact-us", label: "Contact" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
      <span className="h-8 w-10 overflow-hidden" aria-hidden="true">
        <img src="/techeas-logo.png" alt="" className="h-auto w-full" />
      </span>
      Techeas Marketing Agency<span className="text-accent">.</span>
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const items = usePlan();
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/75 py-3 shadow-soft backdrop-blur-xl" : "py-6"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>{n.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {items.length > 0 && (
              <Link to="/your-plan" className="hidden rounded-full border border-foreground/20 px-4 py-2.5 text-sm font-semibold md:inline-flex">Your plan · {items.length}</Link>
            )}
            <Link to="/contact-us" className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105">
              <span className="hidden sm:inline">Get a free mini-audit</span><span className="sm:hidden">Free audit</span>
            </Link>
            <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="relative z-[60] grid h-11 w-11 place-items-center rounded-full bg-ink text-ink-foreground lg:hidden">
              <span className={`absolute h-0.5 w-5 bg-current transition-transform ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-0.5 w-5 bg-current transition-transform ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>
      </header>
      <div className={`fixed inset-0 z-[55] bg-ink text-ink-foreground transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] lg:hidden ${open ? "[clip-path:circle(150%_at_90%_5%)]" : "pointer-events-none [clip-path:circle(0%_at_90%_5%)]"}`}>
        <nav className="flex h-full flex-col justify-center gap-2 px-8">
          {[{ to: "/", label: "Home" }, ...nav, { to: "/your-plan", label: "Your plan" }].map((n, i) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)}
              className={`font-display text-5xl font-bold tracking-tight transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}>{n.label}</Link>
          ))}
          <Link to="/contact-us" onClick={() => setOpen(false)} className="mt-8 self-start rounded-full bg-accent px-6 py-4 font-semibold text-accent-foreground">Get a free mini-audit</Link>
        </nav>
      </div>
    </>
  );
}
