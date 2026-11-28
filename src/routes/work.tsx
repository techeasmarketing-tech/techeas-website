import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ClosingCta } from "@/components/site/Blocks";

const t = "Work — Techeas Marketing";
const d = "Case studies of enquiries and sales we produced for Indian businesses.";

export const Route = createFileRoute("/work")({
  head: () => ({ meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageHero eyebrow="Work" title="Results we can show you" body="Real numbers from real clients. Case studies will appear here as they are published." />
      <ClosingCta />
    </>
  ),
});
