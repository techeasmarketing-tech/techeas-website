import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, ServiceGallery, ClosingCta } from "@/components/site/Blocks";
import type { BizType } from "@/lib/content";

const filters: { id: BizType | "all"; label: string }[] = [
  { id: "all", label: "All" }, { id: "local", label: "Local business" }, { id: "online", label: "Online brand" }, { id: "b2b", label: "B2B" }, { id: "new", label: "New business" },
];
const t = "Services — Techeas Marketing";
const d = "Graphic design, video editing, SEO, PR, brand shoots, social media, influencer marketing, paid campaigns and political campaign services.";

export const Route = createFileRoute("/services/")({
  validateSearch: (s: Record<string, unknown>): { type?: BizType | "all" } => {
    const v = s.type as string;
    return filters.some((f) => f.id === v) ? { type: v as BizType } : {};
  },
  head: () => ({ meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ServicesPage,
});

function ServicesPage() {
  const { type = "all" } = Route.useSearch();
  return (
    <>
      <PageHero eyebrow="Services" title="Everything we run, tracked to results" body="Pick what fits your business. Every service reports on enquiries and sales, not vanity numbers." />
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <div className="-mx-5 mb-12 flex gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
          {filters.map((f) => (
            <Link key={f.id} to="/services" search={f.id === "all" ? {} : { type: f.id }} replace
              className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold transition-all ${type === f.id ? "border-ink bg-ink text-ink-foreground" : "hover:border-foreground"}`}>{f.label}</Link>
          ))}
        </div>
        <ServiceGallery key={type} filter={type} />
      </section>
      <ClosingCta />
    </>
  );
}
