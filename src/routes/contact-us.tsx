import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/Blocks";
import { WHATSAPP_URL } from "@/lib/content";

const t = "Contact — Get a free mini-audit | Techeas Marketing";
const d = "Tell us about your business and get a free mini-audit of your social pages and Google listing.";

export const Route = createFileRoute("/contact-us")({
  head: () => ({ meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <section className="bg-hero relative min-h-screen overflow-hidden pt-36 pb-28">
      <div className="grain absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-accent">Contact</p>
          <h1 className="display-xl mt-6">Start with a free mini-audit</h1>
          <ul className="mt-10 space-y-3 text-lg">
            <li><a href={WHATSAPP_URL} className="font-semibold underline underline-offset-4">Chat on WhatsApp</a></li>
            <li>Phone: +91 7017380716</li>
            <li>Email: techeasmarketingagency@gmail.com</li>
            <li>3rd floor, Vishnu Tower, 259/1, near Saras Hospital, Mangal Pandey Nagar, Ramgarhi, Meerut, Uttar Pradesh 250004</li>
          </ul>
        </div>
        <LeadForm />
      </div>
    </section>
  ),
});
