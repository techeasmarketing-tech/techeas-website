// import { createFileRoute, Link } from "@tanstack/react-router";
// import { ClientScene } from "@/components/three/ClientScene";
// import { Reveal } from "@/components/site/Reveal";
// import { BusinessTypes, ServiceGallery, Faq, ClosingCta } from "@/components/site/Blocks";
// import { proof, steps, pricing, testimonials, WHATSAPP_URL } from "@/lib/content";

// const title = "Techeas Marketing — Marketing you can trace to enquiries and sales";
// const desc = "Social media and digital marketing for Indian businesses. See what every rupee produced. Get a free mini-audit.";

// export const Route = createFileRoute("/")({
//   head: () => ({
//     meta: [
//       { title }, { name: "description", content: desc },
//       { property: "og:title", content: title }, { property: "og:description", content: desc },
//       { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
//     ],
//   }),
//   component: Home,
// });

// function Home() {
//   return (
//     <>
//       <section className="bg-hero relative min-h-[100svh] overflow-hidden">
//         <div className="grain absolute inset-0 opacity-40" />
//         <ClientScene className="absolute inset-0 lg:left-[38%]" />
//         <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 md:px-8 lg:justify-center lg:pb-0">
//           <div className="pointer-events-auto max-w-2xl">
//             <p className="eyebrow text-accent">Techeas Marketing</p>
//             <h1 className="display-xl mt-6">Marketing you can trace to <span className="text-primary">enquiries</span> and <span className="text-accent">sales</span></h1>
//             <p className="mt-8 max-w-lg text-lg text-muted-foreground">We run social media and digital marketing for Indian businesses, and show you what every rupee produced, every [week/month].</p>
//             <div className="mt-10 flex flex-wrap gap-3">
//               <Link to="/contact" className="rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground shadow-deep transition-transform hover:scale-105">Get a free mini-audit</Link>
//               <a href={WHATSAPP_URL} className="rounded-full border border-foreground/20 bg-background/60 px-7 py-4 font-semibold backdrop-blur transition-colors hover:bg-background">Chat on WhatsApp</a>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="bg-ink text-ink-foreground">
//         <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-3 md:px-8">
//           {proof.map((p, i) => (
//             <Reveal key={i} delay={i * 120} className={i === 1 ? "md:translate-y-10" : ""}>
//               <p className="font-display text-8xl font-bold tracking-tighter text-accent md:text-9xl">{p.big}</p>
//               <p className="mt-4 max-w-xs text-lg text-ink-foreground/75">{p.text}</p>
//             </Reveal>
//           ))}
//         </div>
//       </section>

//       <BusinessTypes />

//       <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
//         <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
//           <h2 className="display-lg">What we do</h2>
//           <Link to="/services" className="font-semibold underline underline-offset-8">All services →</Link>
//         </Reveal>
//         <ServiceGallery />
//       </section>

//       <section className="bg-beige">
//         <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-28 md:px-8 lg:grid-cols-[1.1fr_1fr]">
//           <Reveal>
//             <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-primary shadow-deep">
//               <div className="absolute inset-x-10 bottom-10 flex h-1/2 items-end gap-4">
//                 {[22, 30, 28, 45, 60, 82, 100].map((h, i) => (
//                   <div key={i} className={`flex-1 rounded-t-xl ${i === 6 ? "bg-accent" : "bg-primary-foreground/25"}`} style={{ height: `${h}%` }} />
//                 ))}
//               </div>
//               <p className="absolute left-10 top-10 eyebrow text-primary-foreground/60">Case study · [Client]</p>
//               <p className="absolute right-10 top-8 font-display text-8xl font-bold text-primary-foreground">[X]</p>
//             </div>
//           </Reveal>
//           <Reveal delay={150}>
//             <p className="eyebrow text-accent">Featured work</p>
//             <h2 className="display-lg mt-5">How [Client] went from [Y] to [X] enquiries a month</h2>
//             <p className="mt-6 text-lg text-muted-foreground">[Case-study summary to be supplied.]</p>
//             <Link to="/work" className="mt-8 inline-flex rounded-full bg-ink px-7 py-4 font-semibold text-ink-foreground">Read the full story</Link>
//           </Reveal>
//         </div>
//       </section>

//       <Steps />

//       <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
//         <Reveal><h2 className="display-lg">What it costs</h2></Reveal>
//         <div className="mt-14 grid border-t md:grid-cols-3">
//           {pricing.map((p, i) => (
//             <Reveal key={p.name} delay={i * 100} className="border-b py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
//               <p className="eyebrow text-muted-foreground">{p.name}</p>
//               <p className="mt-6 text-muted-foreground">From</p>
//               <p className="font-display text-7xl font-bold tracking-tighter">{p.price}</p>
//               <p className="mt-2 text-muted-foreground">{p.note}</p>
//             </Reveal>
//           ))}
//         </div>
//       </section>

//       <section className="overflow-hidden bg-charcoal py-28 text-ink-foreground">
//         <div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal><h2 className="display-lg">In their words</h2></Reveal></div>
//         <div className="mt-14 flex snap-x gap-6 overflow-x-auto px-5 pb-6 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] [perspective:1200px]">
//           {testimonials.map((t, i) => (
//             <figure key={i} className="tilt w-[85vw] max-w-md shrink-0 snap-start rounded-3xl bg-ink p-10">
//               <span className="font-display text-7xl leading-none text-accent">“</span>
//               <blockquote className="mt-2 text-2xl">{t.quote}</blockquote>
//               <figcaption className="mt-8 text-sm text-ink-foreground/60"><b className="text-ink-foreground">{t.name}</b> · {t.biz}</figcaption>
//             </figure>
//           ))}
//         </div>
//       </section>

//       <section className="mx-auto max-w-5xl px-5 py-28 md:px-8">
//         <Reveal><h2 className="display-lg mb-12">Questions</h2></Reveal>
//         <Faq />
//       </section>

//       <ClosingCta />
//     </>
//   );
// }

// export function Steps() {
//   return (
//     <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
//       <Reveal><h2 className="display-lg max-w-3xl">What happens after you reach out</h2></Reveal>
//       <ol className="relative mt-16 grid gap-6 md:grid-cols-4">
//         <div className="absolute left-0 right-0 top-10 hidden h-px bg-border md:block" />
//         {steps.map((s, i) => (
//           <Reveal as="li" key={i} delay={i * 150} className="relative">
//             <span className={`relative grid h-20 w-20 place-items-center rounded-2xl font-display text-3xl font-bold shadow-deep ${i === 3 ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"}`} style={{ transform: `rotate(${(i - 1.5) * 4}deg)` }}>{i + 1}</span>
//             <p className="mt-6 text-lg">{s}</p>
//           </Reveal>
//         ))}
//       </ol>
//     </section>
//   );
// }


// New code for index.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { ClientScene } from "@/components/three/ClientScene";
import { Reveal } from "@/components/site/Reveal";
import { ProcessSection } from "@/components/site/ProcessSection";
import { BusinessTypes, ServiceGallery, Faq, ClosingCta, BrandMarquee } from "@/components/site/Blocks";
import { pricing, testimonials, WHATSAPP_URL } from "@/lib/content";

const title = "Techeas Marketing — Marketing you can trace to Enquiries and Sales";
const desc = "Social media and digital marketing for Indian businesses. See what every rupee produced. Get a free mini-audit.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
        <section className="bg-hero relative min-h-[100svh] overflow-hidden">
        <div className="grain absolute inset-0 opacity-40" />
        <ClientScene className="absolute inset-0 lg:left-[38%]" />
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-14 pt-28 md:px-8 lg:justify-center lg:pb-0">
          <div className="pointer-events-auto max-w-2xl">
            <p className="eyebrow text-accent">Techeas Marketing</p>
            <h1 className="display-xl mt-6">Marketing you can trace to <span className="text-primary">enquiries</span> and <span className="text-accent">sales</span></h1>
            <p className="mt-8 max-w-lg text-lg text-muted-foreground">We run social media and digital marketing for businesses, and show you what every penny produced, every month.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground shadow-deep transition-transform hover:scale-105">Get a free mini-audit</Link>
              <a href={WHATSAPP_URL} className="rounded-full border border-foreground/20 bg-background/60 px-7 py-4 font-semibold backdrop-blur transition-colors hover:bg-background">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <BrandMarquee />

      <BusinessTypes />

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display-lg">What we do</h2>
          <Link to="/services" className="font-semibold underline underline-offset-8">All services →</Link>
        </Reveal>
        <ServiceGallery />
      </section>

      <section className="bg-beige">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-28 md:px-8 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-primary shadow-deep">
              <div className="absolute inset-x-10 bottom-10 flex h-1/2 items-end gap-4">
                {[22, 30, 28, 45, 60, 82, 100].map((h, i) => (
                  <div key={i} className={`flex-1 rounded-t-xl ${i === 6 ? "bg-accent" : "bg-primary-foreground/25"}`} style={{ height: `${h}%` }} />
                ))}
              </div>
              <p className="absolute left-10 top-10 eyebrow text-primary-foreground/60">Case study · [Client]</p>
              <p className="absolute right-10 top-8 font-display text-8xl font-bold text-primary-foreground">[X]</p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow text-accent">Featured work</p>
            <h2 className="display-lg mt-5">How [Client] went from [Y] to [X] enquiries a month</h2>
            <p className="mt-6 text-lg text-muted-foreground">[Case-study summary to be supplied.]</p>
            <Link to="/work" className="mt-8 inline-flex rounded-full bg-ink px-7 py-4 font-semibold text-ink-foreground">Read the full story</Link>
          </Reveal>
        </div>
      </section>

      <ProcessSection />

      <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
        <Reveal><h2 className="display-lg">What it costs</h2></Reveal>
        <div className="mt-14 grid border-t md:grid-cols-3">
          {pricing.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="border-b py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <p className="eyebrow text-muted-foreground">{p.name}</p>
              <p className="mt-6 text-muted-foreground">From</p>
              <p className="font-display text-7xl font-bold tracking-tighter">{p.price}</p>
              <p className="mt-2 text-muted-foreground">{p.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="overflow-hidden bg-charcoal py-28 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal><h2 className="display-lg">In their words</h2></Reveal></div>
        <div className="mt-14 flex snap-x gap-6 overflow-x-auto px-5 pb-6 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] [perspective:1200px]">
          {testimonials.map((t, i) => (
            <figure key={i} className="tilt w-[85vw] max-w-md shrink-0 snap-start rounded-3xl bg-ink p-10">
              <span className="font-display text-7xl leading-none text-accent">“</span>
              <blockquote className="mt-2 text-2xl">{t.quote}</blockquote>
              <figcaption className="mt-8 text-sm text-ink-foreground/60"><b className="text-ink-foreground">{t.name}</b> · {t.biz}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-28 md:px-8">
        <Reveal><h2 className="display-lg mb-12">Questions</h2></Reveal>
        <Faq />
      </section>

      <ClosingCta />
    </>
  );
}
