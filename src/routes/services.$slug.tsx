import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { getService, services, first30 } from "@/lib/content";
import { Reveal } from "@/components/site/Reveal";
import { Faq, ClosingCta, Glyph } from "@/components/site/Blocks";
import { plan, usePlan } from "@/lib/plan-store";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const s = getService(params.slug);
    if (!s) throw notFound();
    return { slug: s.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData && getService(loaderData.slug);
    if (!s) return { meta: [{ title: "Service not found — Techeas" }, { name: "robots", content: "noindex" }] };
    const t = `${s.name} — Techeas Marketing`;
    return { meta: [{ title: t }, { name: "description", content: s.heroBody }, { property: "og:title", content: t }, { property: "og:description", content: s.heroBody }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: () => <div className="px-8 pt-40 pb-20"><h1 className="display-lg">Service not found</h1><Link to="/services" className="mt-6 inline-block underline">All services</Link></div>,
  component: ServiceDetail,
});

const glyphs = ["pin", "box", "bars", "rocket"];

function ServiceDetail() {
  const { slug } = Route.useLoaderData();
  const s = getService(slug)!;
  const items = usePlan();
  const nav = useNavigate();
  const inPlan = items.includes(s.slug);
  const idx = services.indexOf(s);

  return (
    <>
      <section className="bg-hero relative overflow-hidden pt-32 pb-24">
        <div className="grain absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link> / <Link to="/services" className="hover:text-foreground">Services</Link> / <span className="text-foreground">{s.name}</span>
          </nav>
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="eyebrow text-accent">{s.name}</p>
              <h1 className="display-xl mt-6">{s.heroTitle}</h1>
              <p className="mt-8 max-w-xl text-lg text-muted-foreground">{s.heroBody}</p>
              <p className="mt-6 font-display text-3xl font-bold">{s.price}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground">Get a free mini-audit</Link>
                <button onClick={() => { plan.add(s.slug); if (inPlan) nav({ to: "/your-plan" }); }} className="rounded-full border border-foreground/25 px-7 py-4 font-semibold">
                  {inPlan ? "In your plan — view →" : "Add to my plan"}
                </button>
              </div>
            </div>
            <div className="group relative mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-[3rem] bg-primary shadow-deep [transform:perspective(900px)_rotateY(-12deg)_rotateX(6deg)]">
              <div className="floaty grid h-48 w-48 place-items-center rounded-[2rem] bg-background shadow-deep"><Glyph kind={glyphs[idx % 4]} /></div>
              <div className="floaty absolute -right-6 top-10 h-16 w-16 rounded-full bg-accent shadow-deep" style={{ animationDelay: "-2s" }} />
              <div className="floaty absolute -left-6 bottom-12 h-12 w-24 rounded-2xl bg-beige shadow-deep" style={{ animationDelay: "-4s" }} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
        <Reveal><h2 className="display-lg">What you get</h2></Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {s.getList.map((g, i) => (
            <Reveal key={i} delay={i * 80} className={i === 0 ? "lg:col-span-2" : ""}>
              <div className={`tilt h-full rounded-3xl p-8 ${i === 0 ? "bg-ink text-ink-foreground" : "bg-card border"}`}>
                <span className="font-display text-5xl font-bold text-accent">0{i + 1}</span>
                <p className={`mt-6 ${i === 0 ? "text-3xl font-display font-bold tracking-tight" : "text-lg"}`}>{g}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-28 md:px-8">
          <Reveal><h2 className="display-lg">Your first 30 days</h2></Reveal>
          <ol className="mt-16 space-y-4">
            {first30.map((w, i) => (
              <Reveal as="li" key={w.w} delay={i * 100} className="grid items-baseline gap-4 border-t border-primary-foreground/20 pt-6 md:grid-cols-[200px_1fr]">
                <span className="font-display text-4xl font-bold text-accent">{w.w}</span>
                <p className="text-2xl">{w.t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-28 md:grid-cols-2 md:px-8">
        <Reveal className="rounded-3xl bg-beige p-10">
          <p className="eyebrow text-accent">Proof</p>
          <p className="mt-6 font-display text-8xl font-bold">[X]</p>
          <p className="mt-3 text-lg">[Result for this service for [Client]].</p>
        </Reveal>
        <Reveal delay={120} className="rounded-3xl border p-10">
          <p className="eyebrow text-accent">Price and fit</p>
          <p className="mt-6 font-display text-5xl font-bold">{s.price}</p>
          {s.fits.length > 0 && (
            <p className="mt-4 text-muted-foreground">Best for: {s.fits.map((f) => ({ local: "local shops and clinics", online: "online brands", b2b: "B2B and services firms", new: "new businesses" })[f]).join(", ")}.</p>
          )}
        </Reveal>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-28 md:px-8">
        <Reveal><h2 className="display-lg mb-12">Questions</h2></Reveal>
        <Faq />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal><h2 className="display-lg mb-12">Often paired with</h2></Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {s.pairs.map((p) => { const o = getService(p)!; return (
            <Link key={p} to="/services/$slug" params={{ slug: p }} className="tilt group flex items-center justify-between rounded-3xl bg-beige p-8">
              <div><h3 className="text-3xl">{o.name}</h3><p className="mt-2 text-muted-foreground">{o.short}</p></div>
              <span className="text-3xl transition-transform group-hover:translate-x-2">→</span>
            </Link>); })}
        </div>
      </section>
      <ClosingCta />
    </>
  );
}