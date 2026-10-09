// All bracketed values are placeholders until real business facts are supplied. Never replace with invented data.
export const WHATSAPP_URL = "https://wa.me/917017380716";
export const PHONE_URL = "tel:+917017380716";
export const INSTAGRAM_URL = "https://www.instagram.com/techeas_marketing/";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61569351506281";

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

export const services: Service[] = [
  {
    slug: "social-media-management",
    name: "Social media marketing",
    short: "Platform-ready content, publishing and community management.",
    heroTitle: "Social media marketing built around your business",
    heroBody: "Plan and publish consistent content across your social channels, manage community interactions and review performance with a clear monthly report.",
    price: "From ₹[X] a month",
    fits: ["local", "online", "new"],
    getList: [
      "A content plan shaped around your products, audience and goals.",
      "Platform-ready posts, stories and short-form content.",
      "Publishing and community management on agreed channels.",
      "A report on reach, engagement and enquiries, with next steps.",
    ],
    pairs: ["content-and-video", "influencer-marketing"],
  },
  {
    slug: "paid-ads",
    name: "Meta and Google Ads campaign",
    short: "Campaign setup and optimization across Meta and Google.",
    heroTitle: "Meta and Google campaigns with clear performance tracking",
    heroBody: "Plan, launch and optimize paid campaigns across Meta and Google, with reporting on spend, leads and conversions.",
    price: "From ₹[X] a month plus your ad budget",
    fits: ["online", "b2b", "new", "local"],
    getList: [
      "Campaign objectives, audience and creative planned before launch.",
      "Setup and management across Meta Ads and Google Ads.",
      "Ongoing performance checks and agreed campaign optimizations.",
      "A report on spend, leads and conversions.",
    ],
    pairs: ["graphic-designing", "seo-and-google-business-profile"],
  },
  {
    slug: "seo-and-google-business-profile",
    name: "SEO",
    short: "Improve your website’s visibility in relevant search results.",
    heroTitle: "Build stronger visibility in organic search",
    heroBody: "Improve your site’s technical foundations, content and search relevance so prospective customers can find your business through organic search.",
    price: "From ₹[X] a month",
    fits: ["local", "online", "b2b"],
    getList: [
      "A review of your website and current organic search visibility.",
      "Keyword and content recommendations relevant to your services.",
      "On-page and technical improvements prioritized by impact.",
      "Regular progress reporting with clear next steps.",
    ],
    pairs: ["social-media-management", "pr-marketing"],
  },
  {
    slug: "graphic-designing",
    name: "Graphic designing",
    short: "On-brand graphics for digital channels and campaigns.",
    heroTitle: "Design that makes your brand easy to recognize",
    heroBody: "Create consistent visual assets for social media, advertising and other brand communications, shaped around your identity and campaign needs.",
    price: "From ₹[X] a month",
    fits: ["local", "online", "b2b", "new"],
    getList: [
      "A visual direction aligned with your brand identity.",
      "Campaign and social media graphics in agreed formats.",
      "Design files prepared for the channels where they will appear.",
      "Revisions managed through an agreed feedback process.",
    ],
    pairs: ["social-media-management", "paid-ads"],
  },
  {
    slug: "content-and-video",
    name: "Video Editing",
    short: "Edited video content for social, advertising and digital use.",
    heroTitle: "Video edits that keep your story moving",
    heroBody: "Turn your footage into polished videos for social channels, ads and other digital placements, with formats tailored to where each video will be used.",
    price: "From ₹[X] per project",
    fits: ["local", "online", "b2b", "new"],
    getList: [
      "Footage review and editing direction for the intended audience.",
      "Edited videos formatted for agreed platforms and placements.",
      "Titles, captions, transitions and sound treatment as needed.",
      "Revisions and final exports in agreed file formats.",
    ],
    pairs: ["brand-shoots", "social-media-management"],
  },
  {
    slug: "pr-marketing",
    name: "PR marketing",
    short: "Plan communications that build awareness and credibility.",
    heroTitle: "Put your brand story in front of the right audiences",
    heroBody: "Shape your key messages, plan relevant outreach and coordinate communications that strengthen awareness and credibility for your business.",
    price: "From ₹[X] a month",
    fits: ["local", "online", "b2b", "new"],
    getList: [
      "Core messages and story angles for your brand or announcement.",
      "A communications plan aligned with your business priorities.",
      "Media and audience outreach coordinated with your team.",
      "An activity summary and recommendations for next steps.",
    ],
    pairs: ["influencer-marketing", "social-media-management"],
  },
  {
    slug: "brand-shoots",
    name: "Brand shoots",
    short: "Photography and video captured for your brand and campaigns.",
    heroTitle: "Original visuals made for your brand",
    heroBody: "Plan and produce a brand shoot that captures your people, products or spaces and gives your team useful visuals for marketing.",
    price: "From ₹[X] per shoot",
    fits: ["local", "online", "b2b", "new"],
    getList: [
      "A shoot brief and shot list based on your intended use.",
      "Photography or video captured at the agreed location.",
      "Selected and edited assets prepared for agreed channels.",
      "Final files delivered in agreed formats.",
    ],
    pairs: ["content-and-video", "graphic-designing"],
  },
  {
    slug: "influencer-marketing",
    name: "Influencer marketing",
    short: "Creator collaborations planned around your brand and audience.",
    heroTitle: "Creator partnerships with a clear purpose",
    heroBody: "Find and coordinate relevant creator collaborations, align campaign deliverables and review the results against your goals.",
    price: "From ₹[X] per campaign",
    fits: ["local", "online", "new"],
    getList: [
      "Campaign goals and creator selection criteria.",
      "Creator research and collaboration coordination.",
      "Briefs, deliverables and publishing schedules agreed in advance.",
      "Campaign reporting based on available performance data.",
    ],
    pairs: ["social-media-management", "brand-shoots"],
  },
  {
    slug: "political-campaign",
    name: "Political campaign",
    short: "Campaign communications, creative and digital coordination.",
    heroTitle: "Coordinated communications for political campaigns",
    heroBody: "Plan campaign messaging, creative and digital communications across agreed channels, with clear approvals and activity reporting.",
    price: "From ₹[X] per campaign",
    fits: ["local", "b2b", "new"],
    getList: [
      "Campaign objectives, key messages and communication plan.",
      "Creative assets and content for approved campaign channels.",
      "Coordination of publishing and campaign communications.",
      "Activity reporting and recommendations during the campaign.",
    ],
    pairs: ["graphic-designing", "paid-ads"],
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
  { name: "Social media marketing", price: "₹[X]", note: "a month." },
  { name: "Meta and Google Ads campaign", price: "₹[X]", note: "a month plus your ad budget." },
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