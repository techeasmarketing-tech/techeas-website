import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ClosingCta, Faq } from "@/components/site/Blocks";
import { ProcessSection } from "@/components/site/ProcessSection";

const t = "How it works — Techeas Marketing";
const d = "From a free mini-audit to monthly reports: what happens after you reach out to Techeas.";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({ meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageHero eyebrow="How it works" title="One clear plan. Numbers every month." />
      <ProcessSection />
      <section className="mx-auto max-w-5xl px-5 pb-28 md:px-8"><Faq /></section>
      <ClosingCta />
    </>
  ),
});
