import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ClosingCta } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";

const t = "About — Techeas Marketing";
const d = "Techeas Marketing runs social media and digital marketing for Indian businesses and reports what every rupee produced.";

export const Route = createFileRoute("/about-us")({
  head: () => ({ meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageHero eyebrow="About" title="We measure marketing by what it brings in" body="We run social media and digital marketing for Indian businesses, and show you what every rupee produced." />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-28 md:grid-cols-3 md:px-8">
        {[["Traceable", "Every campaign is tied to enquiries, calls or orders."], ["Honest course-correction", "We change course when the numbers do not move."]].map(([h, b], i) => (
          <Reveal key={h} delay={i * 100} className={`rounded-3xl p-10 ${i === 1 ? "bg-primary text-primary-foreground" : "bg-beige"}`}>
            <h2 className="text-4xl">{h}</h2><p className="mt-4 text-lg opacity-80">{b}</p>
          </Reveal>
        ))}
        <Reveal className="md:col-span-3 rounded-3xl border p-10"><p className="text-lg text-muted-foreground">Techeas Marketing is built around a simple idea: businesses should be able to understand what their marketing is doing. We bring strategy, creative work, and campaign management together, then focus on the enquiries and sales that matter to each business. By sharing clear results and adjusting the plan together, we help clients make more confident decisions about what to do next.</p></Reveal>
      </section>
      <ClosingCta />
    </>
  ),
});
