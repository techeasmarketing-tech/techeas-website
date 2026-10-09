// import { Link } from "@tanstack/react-router";
// import { useState, type FormEvent } from "react";
// import { businessTypes, faqs as defaultFaqs, services, WHATSAPP_URL, type BizType } from "@/lib/content";
// import { Reveal } from "./Reveal";

// export function Glyph({ kind, className = "" }: { kind: string; className?: string }) {
//   // Abstract layered shapes evoking depth; no cartoon illustration.
//   const base = "absolute rounded-2xl shadow-deep transition-transform duration-700";
//   if (kind === "pin") return (
//     <div className={`relative h-28 w-28 ${className}`}>
//       <div className={`${base} left-4 top-2 h-20 w-20 rounded-full rounded-br-none rotate-45 bg-accent group-hover:-translate-y-3`} />
//       <div className="absolute left-[2.9rem] top-[2.4rem] h-6 w-6 rounded-full bg-background" />
//       <div className="absolute bottom-0 left-6 h-3 w-16 rounded-full bg-foreground/15 blur-sm" />
//     </div>
//   );
//   if (kind === "box") return (
//     <div className={`relative h-28 w-28 ${className}`}>
//       <div className={`${base} left-2 top-8 h-18 w-20 bg-primary group-hover:rotate-6`} style={{ height: "4.5rem" }} />
//       <div className={`${base} left-6 top-3 h-10 w-20 bg-beige group-hover:-translate-y-4`} />
//       <div className="absolute left-[3.6rem] top-3 h-10 w-2 bg-accent" />
//     </div>
//   );
//   if (kind === "bars") return (
//     <div className={`relative flex h-28 w-28 items-end gap-2 ${className}`}>
//       {[40, 64, 52, 96].map((h, i) => (
//         <div key={i} className={`w-5 rounded-lg shadow-deep transition-all duration-700 group-hover:scale-y-110 origin-bottom ${i === 3 ? "bg-accent" : "bg-primary"}`} style={{ height: h }} />
//       ))}
//     </div>
//   );
//   return (
//     <div className={`relative h-28 w-28 ${className}`}>
//       <div className={`${base} left-8 top-0 h-24 w-10 rounded-full rounded-b-lg bg-primary group-hover:-translate-y-5`} />
//       <div className={`${base} left-[2.6rem] top-6 h-5 w-5 rounded-full bg-background`} />
//       <div className="absolute bottom-0 left-9 h-6 w-8 rounded-b-full bg-accent group-hover:h-9 transition-all duration-700" />
//     </div>
//   );
// }

// export function BusinessTypes() {
//   return (
//     <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
//       <Reveal><h2 className="display-lg max-w-3xl">What kind of business do you run?</h2></Reveal>
//       <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//         {businessTypes.map((b, i) => (
//           <Reveal key={b.id} delay={i * 90}>
//             <Link to="/services" search={{ type: b.id }} className="tilt group flex h-full min-h-80 flex-col justify-between rounded-3xl border bg-card p-7">
//               <Glyph kind={b.glyph} />
//               <div>
//                 <h3 className="text-2xl">{b.title}</h3>
//                 <p className="mt-3 text-muted-foreground">{b.body}</p>
//               </div>
//             </Link>
//           </Reveal>
//         ))}
//       </div>
//     </section>
//   );
// }

// export function ServiceGallery({ filter }: { filter?: BizType | "all" }) {
//   const list = !filter || filter === "all" ? services : services.filter((s) => s.fits.includes(filter));
//   return (
//     <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 [perspective:1400px]">
//       {list.map((s, i) => (
//         <Reveal key={s.slug} delay={i * 70}>
//           <Link to="/services/$slug" params={{ slug: s.slug }}
//             className={`tilt group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl p-8 ${i % 3 === 1 ? "bg-primary text-primary-foreground" : i % 3 === 2 ? "bg-ink text-ink-foreground" : "bg-beige"}`}>
//             <span className="font-display text-7xl font-bold opacity-15">0{services.indexOf(s) + 1}</span>
//             <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-60" />
//             <div className="relative">
//               <h3 className="text-3xl">{s.name}</h3>
//               <p className="mt-3 opacity-75">{s.short}</p>
//               <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Explore <span className="transition-transform group-hover:translate-x-2">→</span></span>
//             </div>
//           </Link>
//         </Reveal>
//       ))}
//     </div>
//   );
// }

// export function Faq({ items = defaultFaqs }: { items?: { q: string; a: string }[] }) {
//   const [open, setOpen] = useState<number | null>(0);
//   return (
//     <div className="divide-y border-y">
//       {items.map((f, i) => {
//         const isOpen = open === i;
//         return (
//           <div key={f.q}>
//             <button className="flex w-full items-center justify-between gap-6 py-7 text-left" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
//               <span className="font-display text-2xl font-bold tracking-tight md:text-3xl">{f.q}</span>
//               <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border text-xl transition-all duration-500 ${isOpen ? "rotate-45 bg-accent text-accent-foreground border-accent" : ""}`}>+</span>
//             </button>
//             <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
//               <div className="overflow-hidden"><p className="max-w-2xl pb-7 text-lg text-muted-foreground">{f.a}</p></div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// export function LeadForm({ submitLabel = "Get a free mini-audit", extra }: { submitLabel?: string; extra?: string }) {
//   const [sent, setSent] = useState(false);
//   const onSubmit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
//   if (sent) return (
//     <div className="rounded-3xl bg-card p-10 text-card-foreground">
//       <p className="font-display text-4xl font-bold">Thank you.</p>
//       <p className="mt-3 text-muted-foreground">We will reply within [N] working hours.{extra ? ` ${extra}` : ""}</p>
//     </div>
//   );
//   const field = "w-full rounded-2xl border border-input bg-background px-5 py-4 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30";
//   return (
//     <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl bg-card p-6 text-card-foreground shadow-deep md:p-8">
//       <label className="grid gap-2 text-sm font-semibold">Name<input required name="name" autoComplete="name" className={field} /></label>
//       <label className="grid gap-2 text-sm font-semibold">Phone or WhatsApp<input required name="phone" type="tel" autoComplete="tel" className={field} /></label>
//       <label className="grid gap-2 text-sm font-semibold">Type of business
//         <select required name="type" className={field} defaultValue="">
//           <option value="" disabled>Choose one</option>
//           {businessTypes.map((b) => <option key={b.id} value={b.id}>{b.title.replace(".", "")}</option>)}
//         </select>
//       </label>
//       <label className="grid gap-2 text-sm font-semibold">Monthly budget <span className="font-normal text-muted-foreground">(optional)</span><input name="budget" className={field} placeholder="₹" /></label>
//       <button className="mt-2 rounded-full bg-accent px-6 py-4 font-semibold text-accent-foreground transition-transform hover:scale-[1.02]">{submitLabel}</button>
//     </form>
//   );
// }

// export function ClosingCta() {
//   return (
//     <section className="relative overflow-hidden bg-primary text-primary-foreground">
//       <div className="floaty absolute -left-20 top-20 h-64 w-64 rounded-full bg-accent/40 blur-3xl" />
//       <div className="floaty absolute -right-10 bottom-10 h-80 w-80 rounded-[3rem] bg-ink/40 blur-2xl" style={{ animationDelay: "-3s" }} />
//       <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-28 md:px-8 lg:grid-cols-2">
//         <Reveal>
//           <h2 className="display-xl">Start with a free mini-audit</h2>
//           <p className="mt-8 max-w-md text-lg opacity-80">Tell us about your business and we will reply within [N] working hours.</p>
//           <a href={WHATSAPP_URL} className="mt-8 inline-flex rounded-full border border-primary-foreground/30 px-6 py-3 font-semibold">Or chat on WhatsApp →</a>
//         </Reveal>
//         <Reveal delay={150}><LeadForm /></Reveal>
//       </div>
//     </section>
//   );
// }

// export function PageHero({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
//   return (
//     <section className="bg-hero relative overflow-hidden pt-40 pb-20">
//       <div className="grain absolute inset-0 opacity-50" />
//       <div className="relative mx-auto max-w-7xl px-5 md:px-8">
//         <p className="eyebrow text-accent">{eyebrow}</p>
//         <h1 className="display-xl mt-6 max-w-5xl">{title}</h1>
//         {body && <p className="mt-8 max-w-xl text-lg text-muted-foreground">{body}</p>}
//       </div>
//     </section>
//   );
// }


// new code for Blocks
import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { businessTypes, clientLogos, faqs as defaultFaqs, services, WHATSAPP_URL, type BizType } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Glyph({ kind, className = "" }: { kind: string; className?: string }) {
  // Abstract layered shapes evoking depth; no cartoon illustration.
  const base = "absolute rounded-2xl shadow-deep transition-transform duration-700";
  if (kind === "pin") return (
    <div className={`relative h-28 w-28 ${className}`}>
      <div className={`${base} left-4 top-2 h-20 w-20 rounded-full rounded-br-none rotate-45 bg-accent group-hover:-translate-y-3`} />
      <div className="absolute left-[2.9rem] top-[2.4rem] h-6 w-6 rounded-full bg-background" />
      <div className="absolute bottom-0 left-6 h-3 w-16 rounded-full bg-foreground/15 blur-sm" />
    </div>
  );
  if (kind === "box") return (
    <div className={`relative h-28 w-28 ${className}`}>
      <div className={`${base} left-2 top-8 h-18 w-20 bg-primary group-hover:rotate-6`} style={{ height: "4.5rem" }} />
      <div className={`${base} left-6 top-3 h-10 w-20 bg-beige group-hover:-translate-y-4`} />
      <div className="absolute left-[3.6rem] top-3 h-10 w-2 bg-accent" />
    </div>
  );
  if (kind === "bars") return (
    <div className={`relative flex h-28 w-28 items-end gap-2 ${className}`}>
      {[40, 64, 52, 96].map((h, i) => (
        <div key={i} className={`w-5 rounded-lg shadow-deep transition-all duration-700 group-hover:scale-y-110 origin-bottom ${i === 3 ? "bg-accent" : "bg-primary"}`} style={{ height: h }} />
      ))}
    </div>
  );
  return (
    <div className={`relative h-28 w-28 ${className}`}>
      <div className={`${base} left-8 top-0 h-24 w-10 rounded-full rounded-b-lg bg-primary group-hover:-translate-y-5`} />
      <div className={`${base} left-[2.6rem] top-6 h-5 w-5 rounded-full bg-background`} />
      <div className="absolute bottom-0 left-9 h-6 w-8 rounded-b-full bg-accent group-hover:h-9 transition-all duration-700" />
    </div>
  );
}

export function BusinessTypes() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
      <Reveal><h2 className="display-lg max-w-3xl">What kind of business do you run?</h2></Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {businessTypes.map((b, i) => (
          <Reveal key={b.id} delay={i * 90}>
            <Link to="/services" search={{ type: b.id }} className="tilt group flex h-full min-h-80 flex-col justify-between rounded-3xl border bg-card p-7">
              <Glyph kind={b.glyph} />
              <div>
                <h3 className="text-2xl">{b.title}</h3>
                <p className="mt-3 text-muted-foreground">{b.body}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ServiceGallery({ filter }: { filter?: BizType | "all" }) {
  const list = !filter || filter === "all" ? services : services.filter((s) => s.fits.includes(filter));
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 [perspective:1400px]">
      {list.map((s, i) => (
        <Reveal key={s.slug} delay={i * 70}>
          <Link to="/services/$slug" params={{ slug: s.slug }}
            className={`tilt group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl p-8 ${i % 3 === 1 ? "bg-primary text-primary-foreground" : i % 3 === 2 ? "bg-ink text-ink-foreground" : "bg-beige"}`}>
            <span className="font-display text-7xl font-bold opacity-15">0{services.indexOf(s) + 1}</span>
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-60" />
            <div className="relative">
              <h3 className="text-3xl">{s.name}</h3>
              <p className="mt-3 opacity-75">{s.short}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Explore <span className="transition-transform group-hover:translate-x-2">→</span></span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function Faq({ items = defaultFaqs }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y border-y">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button className="flex w-full items-center justify-between gap-6 py-7 text-left" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
              <span className="font-display text-2xl font-bold tracking-tight md:text-3xl">{f.q}</span>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border text-xl transition-all duration-500 ${isOpen ? "rotate-45 bg-accent text-accent-foreground border-accent" : ""}`}>+</span>
            </button>
            <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden"><p className="max-w-2xl pb-7 text-lg text-muted-foreground">{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function LeadForm({ submitLabel = "Get a free mini-audit", extra }: { submitLabel?: string; extra?: string }) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  if (sent) return (
    <div className="rounded-3xl bg-card p-10 text-card-foreground">
      <p className="font-display text-4xl font-bold">Thank you.</p>
      <p className="mt-3 text-muted-foreground">We will reply within [N] working hours.{extra ? ` ${extra}` : ""}</p>
    </div>
  );
  const field = "w-full rounded-2xl border border-input bg-background px-5 py-4 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30";
  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl bg-card p-6 text-card-foreground shadow-deep md:p-8">
      <label className="grid gap-2 text-sm font-semibold">Name<input required name="name" autoComplete="name" className={field} /></label>
      <label className="grid gap-2 text-sm font-semibold">Phone or WhatsApp<input required name="phone" type="tel" autoComplete="tel" className={field} /></label>
      <label className="grid gap-2 text-sm font-semibold">Type of business
        <select required name="type" className={field} defaultValue="">
          <option value="" disabled>Choose one</option>
          {businessTypes.map((b) => <option key={b.id} value={b.id}>{b.title.replace(".", "")}</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold">Monthly budget <span className="font-normal text-muted-foreground">(optional)</span><input name="budget" className={field} placeholder="₹" /></label>
      <button className="mt-2 rounded-full bg-accent px-6 py-4 font-semibold text-accent-foreground transition-transform hover:scale-[1.02]">{submitLabel}</button>
    </form>
  );
}

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="floaty absolute -left-20 top-20 h-64 w-64 rounded-full bg-accent/40 blur-3xl" />
      <div className="floaty absolute -right-10 bottom-10 h-80 w-80 rounded-[3rem] bg-ink/40 blur-2xl" style={{ animationDelay: "-3s" }} />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-28 md:px-8 lg:grid-cols-2">
        <Reveal>
          <h2 className="display-xl">Start with a free mini-audit</h2>
          <p className="mt-8 max-w-md text-lg opacity-80">Tell us about your business and we will reply within [N] working hours.</p>
          <a href={WHATSAPP_URL} className="mt-8 inline-flex rounded-full border border-primary-foreground/30 px-6 py-3 font-semibold">Or chat on WhatsApp →</a>
        </Reveal>
        <Reveal delay={150}><LeadForm /></Reveal>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <section className="bg-hero relative overflow-hidden pt-40 pb-20">
      <div className="grain absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h1 className="display-xl mt-6 max-w-5xl">{title}</h1>
        {body && <p className="mt-8 max-w-xl text-lg text-muted-foreground">{body}</p>}
      </div>
    </section>
  );
}

type ClientLogo = (typeof clientLogos)[number];

function MarqueeRow({ logos, reverse = false }: { logos: ClientLogo[]; reverse?: boolean }) {
  return (
    <div className="marquee">
      <div className="marquee-track" style={{ animationDirection: reverse ? "reverse" : "normal" }}>
        {[...logos, ...logos].map((l, i) => {
          const isCopy = i >= logos.length;
          return (
            <div
              key={`${l.file}-${i}`}
              aria-hidden={isCopy || undefined}
              className={`mr-5 grid h-28 w-52 shrink-0 place-items-center overflow-hidden rounded-3xl bg-white p-5 shadow-soft${isCopy ? " marquee-copy" : ""}`}
            >
              <img
                src={`/logos/${l.file}`}
                alt={isCopy ? "" : l.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-[4.5rem] w-[10.5rem] object-contain"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BrandMarquee() {
  const half = Math.ceil(clientLogos.length / 2);
  return (
    <section aria-label="Brands we've worked with" className="overflow-hidden bg-beige py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="eyebrow text-accent">Brands we've worked with</p>
        </Reveal>
      </div>
      <div className="mt-10 space-y-5">
        <MarqueeRow logos={clientLogos.slice(0, half)} />
        <MarqueeRow logos={clientLogos.slice(half)} reverse />
      </div>
    </section>
  );
}