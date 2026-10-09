import { createFileRoute, Link } from "@tanstack/react-router";
import { getService, services, WHATSAPP_URL } from "@/lib/content";
import { plan, usePlan } from "@/lib/plan-store";
import { LeadForm } from "@/components/site/Blocks";

const t = "Your plan — Techeas Marketing";
const d = "Build your marketing plan from the services you need and request it. No payment required.";

export const Route = createFileRoute("/your-plan")({
  head: () => ({ meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: YourPlan,
});

function YourPlan() {
  const items = usePlan();
  const chosen = items.map(getService).filter(Boolean) as NonNullable<ReturnType<typeof getService>>[];
  const others = services.filter((s) => !items.includes(s.slug));
  return (
    <section className="mx-auto max-w-7xl px-5 pt-36 pb-28 md:px-8">
      <h1 className="display-xl">Your plan</h1>
      <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow text-muted-foreground">Selected services</p>
          {chosen.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed p-10 text-center">
              <p className="text-lg">Nothing in your plan yet.</p>
              <Link to="/services" className="mt-4 inline-block font-semibold underline underline-offset-4">Browse services</Link>
            </div>
          ) : (
            <ul className="mt-6 divide-y border-y">
              {chosen.map((s) => (
                <li key={s.slug} className="flex items-center justify-between gap-6 py-6">
                  <div><p className="font-display text-2xl font-bold">{s.name}</p><p className="text-muted-foreground">{s.price}</p></div>
                  <button onClick={() => plan.remove(s.slug)} className="rounded-full border px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent">Remove</button>
                </li>
              ))}
            </ul>
          )}
          {chosen.length > 0 && <p className="mt-6 text-lg">Estimated starting total: <b className="font-display text-2xl">₹[X] a month</b></p>}

          {others.length > 0 && (
            <>
              <p className="eyebrow mt-14 text-muted-foreground">Add another service</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {others.map((s) => <button key={s.slug} onClick={() => plan.add(s.slug)} className="rounded-full bg-beige px-4 py-2.5 text-sm font-semibold hover:bg-ink hover:text-ink-foreground">+ {s.name}</button>)}
              </div>
            </>
          )}

          <div className="mt-14 rounded-3xl bg-primary p-8 text-primary-foreground">
            <p className="eyebrow opacity-70">What happens next</p>
            <ol className="mt-4 list-decimal space-y-2 pl-5">
              <li>We review your plan and your current pages.</li>
              <li>We send you a free mini-audit within [N] working hours.</li>
              <li>We agree what a good month looks like, then start.</li>
            </ol>
          </div>
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <LeadForm submitLabel="Request this plan" />
          <p className="mt-6 text-center text-muted-foreground">Prefer to talk? <a href={WHATSAPP_URL} className="font-semibold text-foreground underline">WhatsApp</a> or call [Phone].</p>
        </div>
      </div>
    </section>
  );
}
