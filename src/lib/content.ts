// All bracketed values are placeholders until real business facts are supplied. Never replace with invented data.
export const WHATSAPP_URL = "https://wa.me/917017380716";
export const PHONE_URL = "tel:+917017380716";
export const INSTAGRAM_URL = "https://www.instagram.com/techeas_marketing/";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61569351506281";

export type BizType = "local" | "online" | "b2b" | "new";

export const businessTypes: { id: BizType; title: string; body: string; glyph: string; photo: ImageKey }[] = [
  { id: "local", title: "A local shop or clinic.", body: "Get found on Google Maps and fill your calendar or counter.", glyph: "pin", photo: "officeDesks" },
  { id: "online", title: "An online brand.", body: "Turn Instagram and Google ads into orders you can count.", glyph: "box", photo: "officeLaptop" },
  { id: "b2b", title: "A B2B or services firm.", body: "Reach decision makers and get qualified calls, not likes.", glyph: "bars", photo: "whiteboard" },
  { id: "new", title: "A new business.", body: "Launch with one clear plan and a budget you control.", glyph: "rocket", photo: "desk" },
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
    slug: "graphic-designing",
    name: "Graphic designing",
    short: "Posts, ads and brand visuals that look like you.",
    heroTitle: "Design that makes people stop and look",
    heroBody: "Social posts, ad creatives, brochures and brand visuals designed around your business and ready to use on every platform.",
    price: "From ₹[X] a month",
    fits: ["local", "online", "b2b", "new"],
    getList: defaultGet("Graphic designing"),
    pairs: ["social-media-marketing", "video-editing"],
  },
  {
    slug: "video-editing",
    name: "Video editing",
    short: "Reels, ads and brand videos edited to hold attention.",
    heroTitle: "Videos edited to keep people watching",
    heroBody: "We turn your raw footage into reels, ads and brand videos cut for Instagram, YouTube and WhatsApp.",
    price: "From ₹[X] a month",
    fits: ["local", "online", "new"],
    getList: defaultGet("Video editing"),
    pairs: ["brands-shoot", "social-media-marketing"],
  },
  {
    slug: "seo",
    name: "SEO",
    short: "Be found when nearby customers search.",
    heroTitle: "Be found when nearby customers search",
    heroBody: "We set up and improve your Google listing and pages so people nearby find you first.",
    price: "From ₹[X] a month",
    fits: ["local", "online", "b2b"],
    getList: defaultGet("SEO"),
    pairs: ["social-media-marketing", "websites-and-landing-pages"],
  },
  {
    slug: "pr-marketing",
    name: "PR marketing",
    short: "Get your brand talked about in the right places.",
    heroTitle: "Get your brand talked about in the right places",
    heroBody: "We write and pitch your stories to media, bloggers and local publications so more people hear about you.",
    price: "From ₹[X] a month",
    fits: ["b2b", "online", "new"],
    getList: defaultGet("PR marketing"),
    pairs: ["influencer-marketing", "social-media-marketing"],
  },
  {
    slug: "brands-shoot",
    name: "Brands shoot",
    short: "Product and brand shoots made around your real work.",
    heroTitle: "Shoots that show your brand as it really is",
    heroBody: "Photo and video shoots of your products, team and space, shot at your business, not stock images, and ready for your pages, ads and website.",
    price: "From ₹[X] a shoot",
    fits: ["local", "online", "new"],
    getList: defaultGet("Brand shoots"),
    pairs: ["video-editing", "graphic-designing"],
  },
  {
    slug: "social-media-marketing",
    name: "Social media marketing",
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
    pairs: ["video-editing", "meta-and-google-ads"],
  },
  {
    slug: "influencer-marketing",
    name: "Influencer marketing",
    short: "Creators who reach your customers, tracked to enquiries.",
    heroTitle: "Creators who bring you real customers",
    heroBody: "We find the right influencers for your audience, manage the campaign and track what each one produced.",
    price: "From ₹[X] a campaign",
    fits: ["online", "new"],
    getList: defaultGet("Influencer marketing"),
    pairs: ["social-media-marketing", "pr-marketing"],
  },
  {
    slug: "meta-and-google-ads",
    name: "Meta and Google ads campaign",
    short: "Meta and Google campaigns tracked to enquiries and sales.",
    heroTitle: "Ads you can trace to enquiries and sales",
    heroBody: "We run Meta and Google campaigns and track every rupee to the calls, messages and orders it produced.",
    price: "From ₹[X] a month plus your ad budget",
    fits: ["online", "b2b", "new", "local"],
    getList: defaultGet("Meta and Google ads"),
    pairs: ["websites-and-landing-pages", "lead-generation"],
  },
  {
    slug: "political-campaign",
    name: "Political campaign",
    short: "Digital campaigns for candidates and parties.",
    heroTitle: "Digital campaigns that reach people where they are",
    heroBody: "Social media, video, ads and on-ground content planned together for candidates and parties, with clear reporting on reach.",
    price: "From ₹[X]",
    fits: [],
    getList: defaultGet("Political campaign"),
    pairs: ["social-media-marketing", "meta-and-google-ads"],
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
    pairs: ["meta-and-google-ads", "seo"],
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
    pairs: ["meta-and-google-ads", "websites-and-landing-pages"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const proof = [
  { big: "[X]", text: "enquiries a month for [Client], up from [Y] in [Z] months." },
  { big: "[X]", text: "orders tracked to Instagram ads for [Client] in one quarter." },
  { big: "[X]", text: "clients served across [N] cities since [year]." },
];

export const steps: { icon: "research" | "execute" | "optimize"; title: string; body: string; photo: ImageKey }[] = [
  {
    icon: "research",
    title: "Research & Strategy",
    body: "Understand the market, audience, and goals. Build a clear roadmap.",
    photo: "whiteboard",
  },
  {
    icon: "execute",
    title: "Execution & Marketing",
    body: "Launch campaigns, create content, and drive traffic with precision.",
    photo: "openOffice",
  },
  {
    icon: "optimize",
    title: "Optimization & Growth",
    body: "Analyze results, refine tactics, and scale what works.",
    photo: "presenting",
  },
];

export const pricing = [
  { name: "Social media marketing", price: "₹[X]", note: "a month." },
  { name: "Meta and Google ads", price: "₹[X]", note: "a month plus your ad budget." },
  { name: "SEO", price: "₹[X]", note: "a month." },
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

export const clientLogos: { file: string; alt: string }[] = [
  { file: "any-time-fitness.webp", alt: "Any Time Fitness" },
  { file: "br-multispeciality-hospital.webp", alt: "BR Multispeciality Hospital" },
  { file: "greater-kailassh.webp", alt: "Greater Kailassh, Premium Residential Colony" },
  { file: "sabi.webp", alt: "Sabi, Crafted for Beautiful Homes" },
  { file: "shri-vrindavan-city.webp", alt: "Shri Vrindavan City" },
  { file: "medwin-sports.webp", alt: "Medwin Sports, Gym Equipment and Fitness" },
  { file: "fitkoh.webp", alt: "Fitkoh, A Sports Is Forever" },
  { file: "the-mentors.webp", alt: "The Mentors" },
  { file: "solanki.webp", alt: "Solanki" },
  { file: "micas.webp", alt: "Micas" },
  { file: "dharshana-kunj.webp", alt: "Dharshana Kunj" },
  { file: "om-general-store.webp", alt: "Om General Store, Artificial Bridal Jewellery" },
  { file: "makons.webp", alt: "Makons, Kids Unplugged" },
  { file: "willow-master.webp", alt: "Willow Master" },
  { file: "kerautic.webp", alt: "Kerautic" },
  { file: "miecs.webp", alt: "MIECS, Empowering Communities. Transforming Lives." },
  { file: "namastey-humanity-foundation.webp", alt: "Namastey Humanity Foundation" },
  { file: "tbem-school-sisoli.webp", alt: "T.B.E.M. School, Sisoli, Meerut" },
  { file: "soft-cure.webp", alt: "Soft Cure Hospital Software" },
  { file: "landmark-pro.webp", alt: "Landmark Pro Real Estate" },
  { file: "sudhakar-mudranalaya.webp", alt: "Sudhakar Mudranalaya" },
  { file: "studio-yashasvi-photography.webp", alt: "Studio Yashasvi Photography" },
  { file: "evolution-fitness.webp", alt: "Evolution Fitness" },
  { file: "thee-food-boutique.webp", alt: "Thee Food Boutique" },
  { file: "mikano-laminates.webp", alt: "Mikano Laminates" },
  { file: "jyoti-thakur-vastu-consultant.webp", alt: "Jyoti Thakur, Vastu Consultant" },
  { file: "lifeline-of-fitness.webp", alt: "Lifeline of Fitness" },
  { file: "dr-kopal-mithal.webp", alt: "Dr. Kopal Mithal, Excellence in Eye Care" },
  { file: "red-ant.webp", alt: "Red Ant, The Power to Protect" },
  { file: "rashmi-coaching-institute.webp", alt: "Rashmi Coaching Institute" },
  { file: "ak-computech.webp", alt: "AK Computech" },
  { file: "finnanno.webp", alt: "Finnanno" },
  { file: "harish-marbles.webp", alt: "Harish Marbles" },
  { file: "pyramid-meerut.webp", alt: "Pyramid Meerut" },
  { file: "dm-public-school.webp", alt: "D.M. Public School, Parikshit Garh, Meerut" },
  { file: "eye-and-watch.webp", alt: "Eye & Watch" },
  { file: "lakme-salon-meerut.webp", alt: "Lakmē Salon Meerut" },
  { file: "dev-yug-properties.webp", alt: "Dev Yug Properties & Builders" },
  { file: "seafarer-shipping-academy.webp", alt: "Seafarer Shipping Academy" },
  { file: "legacy-estd-1918.webp", alt: "Legacy, Estd. 1918" },
  { file: "achiever-sports.webp", alt: "Achiever Sports" },
  { file: "namaste-meerut.webp", alt: "Namaste Meerut" },
];

// Temporary placeholder photos from Unsplash (free under the Unsplash License).
// To use your own image later, set `src` to a plain path, e.g. "/images/team.jpg" (file in public/images/).
const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=70`;

export const images = {
  team: {
    src: unsplash("photo-1677078610072-7f11ebc4d4d7"),
    alt: "A team of four working together around a table with laptops in a meeting room",
  },
  whiteboard: {
    src: unsplash("photo-1557804506-669a67965ba0"),
    alt: "Three colleagues with laptops watching a teammate explain at a whiteboard",
  },
  officeLaptop: {
    src: unsplash("photo-1758876017801-f5a892ee460a"),
    alt: "A woman working on a laptop at her desk in a modern office",
  },
  desk: {
    src: unsplash("photo-1638202947561-e372255007b3"),
    alt: "A woman working at a desk with a laptop",
  },
  presenting: {
    src: unsplash("photo-1542744173-8e7e53415bb0"),
    alt: "A man presenting to colleagues seated at a table with laptops",
  },
  openOffice: {
    src: unsplash("photo-1748256622734-92241ae7b43f"),
    alt: "Colleagues working at their computers in a bright open-plan office",
  },
  officeWorkers: {
    src: unsplash("photo-1758762641372-e3b52bf061d4"),
    alt: "People working at their desks in a modern office",
  },
  teamDesk: {
    src: unsplash("photo-1573879410256-20077162463f"),
    alt: "Colleagues working together at a table in a bright open office",
  },
  officeDesks: {
    src: unsplash("photo-1560264280-88b68371db39"),
    alt: "A busy open office with people working at their desks",
  },
};

export type ImageKey = keyof typeof images;

// "Follow every rupee from ad to sale" infographic on the homepage.
export const traceFlow: { icon: "ad" | "enquiry" | "call" | "sale"; title: string; body: string }[] = [
  { icon: "ad", title: "Ad or post", body: "People see you on Instagram, Google or Maps." },
  { icon: "enquiry", title: "Enquiry", body: "They message, call or fill in a form." },
  { icon: "call", title: "Conversation", body: "Your team replies and follows up." },
  { icon: "sale", title: "Sale", body: "We tie the sale back to where it began." },
];