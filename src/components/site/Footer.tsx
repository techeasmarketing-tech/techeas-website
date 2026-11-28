import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Phone } from "lucide-react";
import { FACEBOOK_URL, INSTAGRAM_URL, PHONE_URL, services, WHATSAPP_URL } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="display-lg max-w-4xl">Marketing you can <span className="text-accent">trace.</span></p>
        <div className="mt-16 grid gap-10 border-t border-ink-foreground/15 pt-10 md:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold">Techeas<span className="text-accent">.</span></p>
            <p className="mt-3 text-sm text-ink-foreground/60">Social media and digital marketing for Indian businesses.</p>
          </div>
          <div>
            <p className="eyebrow text-ink-foreground/50">Services</p>
            <ul className="mt-4 space-y-2 text-sm">
              {services.map((s) => <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-accent">{s.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ink-foreground/50">Company</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/work" className="hover:text-accent">Work</Link></li>
              <li><Link to="/how-it-works" className="hover:text-accent">How it works</Link></li>
              <li><Link to="/about-us" className="hover:text-accent">About</Link></li>
              <li><Link to="/your-plan" className="hover:text-accent">Your plan</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ink-foreground/50">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-foreground/80">
              <li>Phone: +91 7017380716</li>
              <li>Email: techeasmarketingagency@gmail.com</li>
              <li>3rd floor, Vishnu Tower, 259/1, near Saras Hospital, Mangal Pandey Nagar, Ramgarhi, Meerut, Uttar Pradesh 250004</li>
              <li><a href={WHATSAPP_URL} className="hover:text-accent">Chat on WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-16 text-xs text-ink-foreground/40">© 2026 Techeas Marketing</p>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  const base =
    "flex h-12 w-12 items-center justify-center rounded-full shadow-deep transition-transform hover:scale-110 md:h-14 md:w-14";
  const icon = "h-5 w-5 md:h-6 md:w-6";
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 md:right-5">
      <a
        href={PHONE_URL}
        aria-label="Call us"
        className={`${base} bg-primary text-primary-foreground`}
      >
        <Phone className={icon} aria-hidden />
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`${base} bg-[#25D366] text-white`}
      >
        <svg viewBox="0 0 24 24" className={`${icon} fill-current`} aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.6-.1 1.2Z" />
        </svg>
      </a>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Techeas on Instagram"
        className={`${base} bg-[linear-gradient(45deg,#f09433,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888)] text-white`}
      >
        <Instagram className={icon} aria-hidden />
      </a>
      <a
        href={FACEBOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Techeas on Facebook"
        className={`${base} bg-[#1877F2] text-white`}
      >
        <Facebook className={icon} aria-hidden />
      </a>
    </div>
  );
}