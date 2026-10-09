import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ClosingCta } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { proof } from "@/lib/content";

const t = "Work — Techeas Marketing";
const d = "Case studies of enquiries and sales we produced for Indian businesses.";

export const Route = createFileRoute("/work")({
  head: () => ({ meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageHero eyebrow="Work" title="Results we can show you" body="Real numbers from real clients. Case studies will appear here as they are published." />
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal className="grid items-center gap-12 rounded-[2rem] bg-ink p-10 text-ink-foreground md:grid-cols-2 md:p-16">
          <div>
            <p className="eyebrow text-accent">Case study · [Client]</p>
            <h2 className="display-lg mt-6">How [Client] went from [Y] to [X] enquiries a month</h2>
            <p className="mt-6 text-ink-foreground/70">[Full case-study story to be supplied: the starting point, what we changed, and what it produced.]</p>
          </div>
          <p className="text-right font-display text-[10rem] font-bold leading-none text-accent">[X]</p>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {proof.map((p, i) => (
            <Reveal key={i} delay={i * 100} className="rounded-3xl bg-beige p-8">
              <p className="font-display text-7xl font-bold">{p.big}</p><p className="mt-3">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <ClosingCta />
    </>
  ),
});
