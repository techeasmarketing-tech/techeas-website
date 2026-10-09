// All bracketed values are placeholders until real business facts are supplied. Never replace with invented data.
export const WHATSAPP_URL = "https://wa.me/[number]";

export type BizType = "local" | "online" | "b2b" | "new";

export const businessTypes: { id: BizType; title: string; body: string; glyph: string }[] = [
  { id: "local", title: "A local shop or clinic.", body: "Get found on Google Maps and fill your calendar or counter.", glyph: "pin" },
  { id: "online", title: "An online brand.", body: "Turn Instagram and Google ads into orders you can count.", glyph: "box" },
  { id: "b2b", title: "A B2B or services firm.", body: "Reach decision makers and get qualified calls, not likes.", glyph: "bars" },
  { id: "new", title: "A new business.", body: "Launch with one clear plan and a budget you control.", glyph: "rocket" },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  heroTitle: string;
  heroBody: string;
  price: string;
  fits: BizType[];
  getList: string[];
  pairs: string[];
};

const defaultGet = (name: string) => [
  `A plan for ${name.toLowerCase()} built around your real products and customers.`,
  "Work delivered on an agreed schedule every [week/month].",
  "A one-page report on enquiries and what we will change.",
  "One call a month to go through it with you.",
];

export const services: Service[] = [
  {
    slug: "social-media-management",
    name: "Social media management",
    short: "Weekly posts, replies and reports for your brand pages.",
    heroTitle: "Social media that brings in customers, not just likes",
    heroBody: "We plan, post and reply on your Instagram and Facebook pages and send you a report on what each post produced.",
    price: "From ₹[X] a month",
    fits: ["local", "online", "new"],
    getList: [
      "[X] posts and [Y] stories planned around your real products and customers.",
      "Replies to comments and messages within [N] hours on working days.",
      "Photos or short reels from one shoot every [N] weeks.",
      "A one-page report on followers, enquiries and what we will change.",
      "One call a month to go through it with you.",
    ],
    pairs: ["content-and-video", "paid-ads"],
  },
  {
    slug: "paid-ads",
    name: "Paid ads",
    short: "Meta and Google campaigns tracked to enquiries and sales.",
    heroTitle: "Ads you can trace to enquiries and sales",
    heroBody: "We run Meta and Google campaigns and track every rupee to the calls, messages and orders it produced.",
    price: "From ₹[X] a month plus your ad budget",
    fits: ["online", "b2b", "new", "local"],
    getList: defaultGet("Paid ads"),
    pairs: ["websites-and-landing-pages", "lead-generation"],
  },
  {
    slug: "seo-and-google-business-profile",
    name: "SEO and Google Business Profile",
    short: "Be found when nearby customers search.",
    heroTitle: "Be found when nearby customers search",
    heroBody: "We set up and improve your Google listing and pages so people nearby find you first.",
    price: "From ₹[X] a month",
    fits: ["local", "b2b"],
    getList: defaultGet("Local search"),
    pairs: ["social-media-management", "websites-and-landing-pages"],
  },
  {
    slug: "content-and-video",
    name: "Content and video",
    short: "Photos, reels and posts made around your real work.",
    heroTitle: "Content made around your real work",
    heroBody: "Photos, reels and posts shot at your business, not stock images.",
    price: "From ₹[X] a month",
    fits: ["local", "online", "new"],
    getList: defaultGet("Content"),
    pairs: ["social-media-management", "paid-ads"],
  },
  {
    slug: "websites-and-landing-pages",
    name: "Websites and landing pages",
    short: "Fast pages built to turn visits into calls.",
    heroTitle: "Pages built to turn visits into calls",
    heroBody: "Fast, clear websites and landing pages with one job: get the visitor to call, message or order.",
    price: "From ₹[X]",
    fits: ["b2b", "new", "online"],
    getList: defaultGet("Your website"),
    pairs: ["paid-ads", "seo-and-google-business-profile"],
  },
  {
    slug: "lead-generation",
    name: "Lead generation",
    short: "Forms and WhatsApp follow-up that your sales team can use.",
    heroTitle: "Leads your sales team can actually use",
    heroBody: "Forms, WhatsApp follow-up and simple tracking so every enquiry reaches someone who can close it.",
    price: "From ₹[X] a month",
    fits: ["b2b", "online"],
    getList: defaultGet("Lead generation"),
    pairs: ["paid-ads", "websites-and-landing-pages"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const proof = [
  { big: "[X]", text: "enquiries a month for [Client], up from [Y] in [Z] months." },
  { big: "[X]", text: "orders tracked to Instagram ads for [Client] in one quarter." },
  { big: "[X]", text: "clients served across [N] cities since [year]." },
];

export const steps = [
  "We send you a free mini-audit of your current social pages and Google listing.",
  "We agree what a good month looks like for your business.",
  "We run the plan and send you a short report every [week/month].",
  "We change course when the numbers do not move.",
];

export const pricing = [
  { name: "Social media management", price: "₹[X]", note: "a month." },
  { name: "Paid ads", price: "₹[X]", note: "a month plus your ad budget." },
  { name: "Local search", price: "₹[X]", note: "a month." },
];

export const testimonials = [
  { quote: "[Testimonial quote from the client.]", name: "[Name]", biz: "[Business], [City]" },
  { quote: "[Testimonial quote from the client.]", name: "[Name]", biz: "[Business], [City]" },
  { quote: "[Testimonial quote from the client.]", name: "[Name]", biz: "[Business], [City]" },
];

export const faqs = [
  { q: "How much should I spend?", a: "[Answer to be supplied.]" },
  { q: "Is there a contract?", a: "[Answer to be supplied.]" },
  { q: "How soon will I see results?", a: "[Answer to be supplied.]" },
  { q: "What will I see each month?", a: "A short report on enquiries, sales we can trace, and what we will change next." },
  { q: "What if it is not working?", a: "We change course when the numbers do not move." },
];

export const first30 = [
  { w: "Week 1", t: "Audit your pages and agree what a good month looks like." },
  { w: "Week 2", t: "Plan the content calendar and approve it with you." },
  { w: "Week 3", t: "First posts go live and replies begin." },
  { w: "Week 4", t: "Your first report arrives and we adjust the plan." },
];
