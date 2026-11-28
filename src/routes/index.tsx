import { createFileRoute, Link } from "@tanstack/react-router";
import { ClientScene } from "@/components/three/ClientScene";
import { Reveal } from "@/components/site/Reveal";
import { BusinessTypes, ServiceGallery, Faq, ClosingCta, BrandMarquee, ProcessSection } from "@/components/site/Blocks";
import { TeamGallery, TraceFlow } from "@/components/site/Media";
import { testimonials, WHATSAPP_URL } from "@/lib/content";

const title = "Techeas Marketing — Marketing you can trace to enquiries and sales";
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
        <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 md:px-8 lg:justify-center lg:pb-0">
          <div className="pointer-events-auto max-w-2xl">
            <p className="eyebrow text-accent">Techeas Marketing</p>
            <h1 className="display-xl mt-6">Marketing you can trace to <span className="text-primary">enquiries</span> and <span className="text-accent">sales</span></h1>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact-us" className="rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground shadow-deep transition-transform hover:scale-105">Get a free mini-audit</Link>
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

      <TeamGallery />

      <TraceFlow />

      <ProcessSection />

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