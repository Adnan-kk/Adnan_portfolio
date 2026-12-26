// All site content lives here. Sources: Adnan_cv.pdf, the original portfolio
// data file, and each live project's own title and description.

export const site = {
  name: "Mohammed Adnan KA",
  short: "Adnan",
  role: "Web Developer & Digital Marketer",
  tagline: "Web Developer & Digital Marketer",
  email: "adnankodu01@gmail.com",
  phone: "+91 9061546248",
  phoneHref: "tel:+919061546248",
  whatsapp: "https://wa.me/919061546248",
  location: "Malappuram, Kerala, India",
  linkedin: "https://www.linkedin.com/in/mohammed-adnan-ka-b93682287",
  cv: "/Adnan_cv.pdf",
  url: "https://dem.pixelprosolution.com",
  availability: "Open to web development and digital marketing roles",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { n: 100, suffix: "+", label: "Live websites delivered" },
  { n: 3, suffix: "+", label: "Years of experience" },
  { n: 4, suffix: "", label: "Companies worked with" },
];

export const about = {
  lead: "I build websites and online stores and run digital marketing, from WordPress and Shopify builds to Meta Ads, social media and SEO.",
  body: [
    "I have delivered more than 100 live websites for clients in the UAE, the wider GCC, India, the UK and the USA. The work covers custom themes, plugin customization, store setup, payment gateways, on-page SEO and speed optimization, along with Meta Ads campaigns and social media handling.",
    "I currently work as a Senior Web Developer and Digital Marketer at Pixel Pro Solution in Calicut, where I also mentor interns on live client projects. I use AI tools such as Claude Code, ChatGPT, Codex and Gemini to speed up development.",
  ],
  education: { degree: "Bachelor of Commerce (BCom) in Taxation", school: "Calicut University", when: "2020 to 2023" },
  regions: ["UAE", "Saudi Arabia", "Bahrain", "Oman", "Qatar", "India", "UK", "USA"],
};

export const services = [
  { title: "WordPress Development", text: "Custom themes, plugin customization, Elementor builds and SEO-ready business websites." },
  { title: "WooCommerce Development", text: "Stores, product setup, checkout, and Stripe, Razorpay and PayPal integration." },
  { title: "Shopify Development", text: "Store setup, Liquid theme customization, collections and app integration." },
  { title: "Frontend Development", text: "Responsive interfaces in HTML, CSS, JavaScript, Bootstrap, React.js and Next.js." },
  { title: "Digital Marketing", text: "Meta Ads campaigns, social media handling, on-page SEO, Search Console, Analytics and Brevo email campaigns." },
  { title: "Website Redesign", text: "Mobile-first redesigns, layout restructuring and usability improvements." },
  { title: "Hosting & Maintenance", text: "Hosting, DNS, business email, security, speed optimization and go-live support." },
];

export const tech: Record<string, string[]> = {
  Frontend: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React.js", "Next.js"],
  "CMS & Commerce": ["WordPress", "WooCommerce", "Shopify", "Elementor", "Liquid"],
  "Backend & Integration": ["PHP", "MySQL", "REST APIs"],
  "Digital Marketing": ["Meta Ads", "Social Media", "Yoast SEO", "Search Console", "Analytics", "Brevo"],
  Tools: ["Git", "VS Code", "Figma", "Canva", "cPanel", "FileZilla", "Hostinger", "GoDaddy", "Bluehost", "GoViral Host"],
};

export const aiTools = ["Claude Code", "ChatGPT", "Codex", "Antigravity", "Gemini", "Google AI Studio", "Google Flow"];

export type Project = {
  slug: string;
  title: string;
  url: string;
  category: "E-commerce" | "Business";
  stack: string[];
  desc: string;
  featured?: boolean;
};

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
export const projectHost = (p: Project) => host(p.url);

// Platforms were read from each live site's markup.
export const projects: Project[] = [
  // Featured: the eight projects from the original portfolio.
  { slug: "pixelprosolution", title: "Pixel Pro Solution", url: "https://pixelprosolution.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a web development and digital marketing agency in Calicut, Kerala, serving clients across India and the GCC.", featured: true },
  { slug: "engcover", title: "EngCover", url: "https://engcover.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a Dubai engineering and construction firm covering design, authority approvals and project execution.", featured: true },
  { slug: "partspire", title: "Partspire", url: "https://partspire.com", category: "E-commerce", stack: ["WordPress", "WooCommerce", "Elementor"], desc: "Online store for marine, truck and heavy equipment spare parts in the UAE.", featured: true },
  { slug: "ecocartz", title: "Ecocartz", url: "https://ecocartz.ae", category: "E-commerce", stack: ["Shopify"], desc: "Online store for golf carts, mobility scooters and electric bikes in the UAE.", featured: true },
  { slug: "360-interiors", title: "360 Interior Design", url: "https://360interiorsdesigns.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "English and Arabic website for an interior design and fit-out company.", featured: true },
  { slug: "kodi-holidays", title: "Kodi Holidays", url: "https://kodiholidays.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Travel website for a Lakshadweep tour operator, with packages, guidelines and a gallery.", featured: true },
  { slug: "mainandco", title: "Main & Co", url: "https://mainandco.ae", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a UAE business group with workforce, entertainment and vending divisions.", featured: true },
  { slug: "jazara", title: "Jazara Interiors", url: "https://jazara.in", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for an interior design and fit-out company working on homes, offices and commercial spaces.", featured: true },
  { slug: "edmerit-academy", title: "Edmerit Academy", url: "https://edmeritacademy.com", category: "Business", stack: ["WordPress", "WooCommerce", "Elementor"], desc: "Website for a stock market training institute with online and offline courses.", featured: true },

  // E-commerce
  { slug: "tanwoodleather", title: "Tanwood Leather", url: "https://tanwoodleather.com", category: "E-commerce", stack: ["WordPress", "WooCommerce", "Elementor"], desc: "Online store for handcrafted leather wallets, bags and belts across India." },
  { slug: "demo-pixelpro", title: "Greenway Adventures", url: "https://demo.pixelprosolution.com", category: "E-commerce", stack: ["WordPress", "WooCommerce", "Elementor"], desc: "WooCommerce website for an outdoor adventure brand." },
  { slug: "eshopeei", title: "Eshopeei", url: "https://eshopeei.com", category: "E-commerce", stack: ["WordPress", "WooCommerce", "Elementor"], desc: "Online electronics store delivering across Qatar." },
  { slug: "aamfaperfumes", title: "AAMFA Perfumes", url: "https://aamfaperfumes.com", category: "E-commerce", stack: ["WordPress", "WooCommerce", "Elementor"], desc: "Online store for Arabic perfumes, oud and attars in Oman." },
  { slug: "cetoman", title: "Central Electrical Trading", url: "https://cetoman.com", category: "E-commerce", stack: ["WordPress", "WooCommerce", "Elementor"], desc: "Catalogue and store for an electrical and industrial supplier in Oman." },

  // Business
  { slug: "collinsspices", title: "Collins Spices", url: "https://collinsspices.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a spice, coffee and tea supplier in Idukki, Kerala." },
  { slug: "albrozza", title: "Albrozza", url: "https://albrozza.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a restaurant serving broast chicken, burgers and pizza." },
  { slug: "bestonengineering", title: "Beston", url: "https://bestonengineering.com", category: "Business", stack: ["WordPress", "WooCommerce", "Elementor"], desc: "Website for an interior fit-out and fabrication company." },
  { slug: "uaetelevision", title: "UAE Television & Radio", url: "https://uaetelevision.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a UAE television and radio channel with local news and entertainment." },
  { slug: "theaptsolutions", title: "APT Solutions", url: "https://theaptsolutions.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a business consulting, accounting and compliance firm." },
  { slug: "5m-int", title: "5M International", url: "https://5m-int.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a training and consultancy company." },
  { slug: "aoneairconditioner", title: "A One Air Conditioner", url: "https://aoneairconditioner.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a Daikin AC and HVAC dealer in Kerala." },
  { slug: "cloudlinecargo", title: "Cloud Line Cargo", url: "https://cloudlinecargo.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for an international air and sea cargo company in Kerala." },
  { slug: "haadgroup", title: "HAAD Group", url: "https://haadgroup.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a construction and engineering group in Saudi Arabia and India." },
  { slug: "alhamidumrah", title: "Al Hamid Umrah", url: "https://alhamidumrah.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for an Umrah and Hajj travel agency in Dubai." },
  { slug: "binawdantradingsa", title: "Bin Awdan Trading", url: "https://binawdantradingsa.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a food trading company in Dammam, Saudi Arabia." },
  { slug: "redexcargo", title: "Redex Logistics", url: "https://redexcargo.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a courier, freight and relocation company." },
  { slug: "raccoarabia", title: "RACCO", url: "https://raccoarabia.com", category: "Business", stack: ["WordPress", "WooCommerce", "Elementor"], desc: "Website for a transport contracting company in Saudi Arabia." },
  { slug: "coldzoneuae", title: "Cold Zone", url: "https://coldzoneuae.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for a radiator and cooling systems manufacturer in the UAE." },
  { slug: "afafshaya", title: "AFAF Shaya", url: "https://afafshaya.pixelprosolution.com", category: "Business", stack: ["WordPress", "Elementor"], desc: "Website for an EPC and water treatment company in Jeddah, Saudi Arabia." },
];

// Client logos, taken from each client's live site header (shown with permission).
// `dark` marks white logos that need a dark tile.
const clientLogos: Record<string, { file: string; width: number; height: number; dark?: boolean }> = {
  engcover: { file: "engcover.png", width: 580, height: 187 },
  partspire: { file: "partspire.png", width: 1536, height: 349 },
  ecocartz: { file: "ecocartz.png", width: 351, height: 225 },
  "360-interiors": { file: "360-interiors.png", width: 1024, height: 259, dark: true },
  "kodi-holidays": { file: "kodi-holidays.png", width: 790, height: 433 },
  mainandco: { file: "mainandco.png", width: 578, height: 293, dark: true },
  jazara: { file: "jazara.png", width: 1290, height: 820 },
  "edmerit-academy": { file: "edmerit-academy.png", width: 878, height: 284 },
  tanwoodleather: { file: "tanwoodleather.svg", width: 180, height: 60 },
  eshopeei: { file: "eshopeei.png", width: 2795, height: 1633 },
  aamfaperfumes: { file: "aamfaperfumes.png", width: 2560, height: 2560 },
  cetoman: { file: "cetoman.png", width: 214, height: 119 },
  collinsspices: { file: "collinsspices.png", width: 512, height: 512 },
  albrozza: { file: "albrozza.png", width: 1024, height: 375 },
  bestonengineering: { file: "bestonengineering.png", width: 922, height: 903 },
  uaetelevision: { file: "uaetelevision.webp", width: 1722, height: 640, dark: true },
  theaptsolutions: { file: "theaptsolutions.png", width: 811, height: 150 },
  "5m-int": { file: "5m-int.png", width: 300, height: 68, dark: true },
  aoneairconditioner: { file: "aoneairconditioner.png", width: 724, height: 392 },
  cloudlinecargo: { file: "cloudlinecargo.png", width: 700, height: 466 },
  haadgroup: { file: "haadgroup.png", width: 659, height: 131 },
  alhamidumrah: { file: "alhamidumrah.png", width: 1024, height: 343 },
  binawdantradingsa: { file: "binawdantradingsa.png", width: 1024, height: 474 },
  redexcargo: { file: "redexcargo.jpg", width: 1600, height: 754 },
  raccoarabia: { file: "raccoarabia.png", width: 1600, height: 584, dark: true },
  coldzoneuae: { file: "coldzoneuae.png", width: 512, height: 211 },
  afafshaya: { file: "afafshaya.png", width: 381, height: 380 },
};

export const clients = projects
  .filter((p) => clientLogos[p.slug])
  .map((p) => ({ name: p.title, url: p.url, ...clientLogos[p.slug], src: `/clients/${clientLogos[p.slug].file}` }));

export const experience = [
  {
    role: "Senior Web Developer & Digital Marketer", co: "Pixel Pro Solution", place: "Calicut", when: "Nov 2025 to Present", current: true,
    logo: { src: "/logos/pixel-pro-solution.png", width: 794, height: 288, tile: "dark" },
    pts: [
      "Build and maintain Shopify and WooCommerce stores end to end, from theme customization and product setup to checkout and payment integration.",
      "Handle hosting setup, domain configuration, business email and go-live for clients.",
      "Deliver websites and online stores for clients in the UAE, Saudi Arabia, Bahrain and across the GCC.",
      "Plan and run digital marketing for clients: on-page SEO, Google Search Console and Analytics, Meta Ads and Brevo email campaigns.",
      "Mentor and train interns in WordPress on live client projects.",
    ],
  },
  {
    role: "Web Developer & Digital Marketer", co: "Hue Solution", place: "Thiruvananthapuram", when: "May 2025 to Oct 2025",
    logo: { src: "/logos/hue-solution.png", width: 838, height: 840, tile: "light" },
    pts: [
      "Designed, developed and managed custom WordPress websites for multiple clients, from requirements to launch.",
      "Strengthened website security and performance and integrated plugins.",
      "Handled social media accounts and ran Meta Ads campaigns for clients.",
      "Worked with the graphic design and content teams on website and campaign creatives.",
    ],
  },
  {
    role: "WordPress Developer", co: "Empire AE IT Services", place: "Kochi", when: "Feb 2024 to Apr 2025",
    logo: { src: "/logos/empire-ae.png", width: 132, height: 94, tile: "light" },
    pts: [
      "Customized WordPress themes and plugins to client requirements.",
      "Built and maintained responsive websites focused on speed and search visibility.",
      "Integrated third-party tools and APIs.",
    ],
  },
  {
    role: "Web Developer", co: "SMEC Labs", place: "Kochi", when: "Jul 2023 to Jan 2024",
    logo: { src: "/logos/smec-labs.png", width: 700, height: 156, tile: "light" },
    pts: [
      "Developed responsive web interfaces using HTML, CSS, JavaScript, Bootstrap and React.js.",
      "Turned UI/UX designs into working interfaces with the design team.",
    ],
  },
];

export const certifications = [
  "Front-End Developer, SMEC Labs",
  "Web Developer, Empire AE IT Services",
  "WordPress Developer, Hue Solution",
  "National Service Scheme (NSS), 2018",
];

export const workflow = [
  { title: "Discover", text: "Requirements, business goals and audience." },
  { title: "Build", text: "Site structure, responsive layouts and functionality." },
  { title: "Test and launch", text: "Cross-device testing, speed work, hosting and go-live." },
];

export const faqs = [
  { q: "What types of websites do you build?", a: "Business sites, e-commerce stores and custom WordPress or Shopify builds for industries including interiors, travel, education, healthcare and retail." },
  { q: "Do you work with WordPress and WooCommerce?", a: "Yes. That is my main work: custom themes, plugin customization, Elementor and WooCommerce stores." },
  { q: "Can you customize Shopify themes?", a: "Yes. I do store setup, Liquid customization, collections, apps and payments." },
  { q: "Is the work responsive?", a: "Every site is built mobile-first and checked across browsers and devices." },
  { q: "Can you redesign an existing site?", a: "Yes, including layout, usability and speed improvements." },
  { q: "Do you offer digital marketing?", a: "Yes. I run Meta Ads campaigns, handle social media accounts, and do on-page SEO, Search Console, Analytics and Brevo email campaigns." },
  { q: "Are you available for freelance or remote work?", a: "I am open to web development and digital marketing roles. Use the contact form to discuss projects or roles." },
];

// Quick answers for the chat assistant. They work without the AI service, and
// `keys` lets a typed question match the closest one.
export const chatFaqs: { q: string; a: string; keys: string[]; href?: string; link?: string }[] = [
  {
    q: "What services do you offer?",
    a: "WordPress, WooCommerce and Shopify development, frontend development, digital marketing (Meta Ads, social media, SEO), website redesign, and hosting and maintenance.",
    keys: ["service", "offer", "do you do", "help", "provide"],
    href: "#services",
    link: "See services",
  },
  {
    q: "Do you run Meta Ads and digital marketing?",
    a: "Yes. I run Meta Ads campaigns, handle social media accounts, and do on-page SEO, Google Search Console and Analytics setup, and Brevo email campaigns.",
    keys: ["meta", "ads", "facebook", "instagram", "marketing", "social", "seo", "campaign", "google", "email"],
  },
  {
    q: "Can you build an online store?",
    a: "Yes. I build WooCommerce and Shopify stores: product setup, checkout, collections, apps, and Stripe, Razorpay and PayPal payments.",
    keys: ["store", "shop", "ecommerce", "e-commerce", "shopify", "woocommerce", "payment", "product"],
    href: "#work",
    link: "View stores",
  },
  {
    q: "Can I see your work?",
    a: "There are 29 live projects in the Work section, including EngCover, Partspire, Ecocartz and Kodi Holidays.",
    keys: ["work", "project", "portfolio", "example", "sample", "website you"],
    href: "#work",
    link: "View work",
  },
  {
    q: "Which countries do you work with?",
    a: "Clients in the UAE, Saudi Arabia, Bahrain, Oman, Qatar, India, the UK and the USA. I am based in Malappuram, Kerala, India.",
    keys: ["country", "countries", "where", "uae", "dubai", "saudi", "gcc", "location", "based", "remote"],
  },
  {
    q: "Do you handle hosting and maintenance?",
    a: "Yes: hosting setup, DNS, business email, security, speed optimization and go-live support.",
    keys: ["host", "hosting", "domain", "dns", "maintenance", "email setup", "speed", "security"],
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes, including mobile-first layout, usability and speed improvements.",
    keys: ["redesign", "existing", "update", "revamp", "improve"],
  },
  {
    q: "Are you open to jobs?",
    a: "Yes. I am open to web development and digital marketing roles. You can download my CV or send a message.",
    keys: ["job", "hire", "hiring", "role", "vacancy", "position", "cv", "resume", "freelance", "available"],
  },
  {
    q: "How do I contact Adnan?",
    a: "WhatsApp or call +91 9061546248, or email adnankodu01@gmail.com. You can also use the contact form.",
    keys: ["contact", "phone", "call", "whatsapp", "email", "reach", "talk", "number"],
    href: "#contact",
    link: "Contact form",
  },
];

export function matchFaq(text: string) {
  const t = ` ${text.toLowerCase()} `;
  let best: (typeof chatFaqs)[number] | null = null;
  let score = 0;
  for (const f of chatFaqs) {
    const s = f.keys.reduce((n, k) => n + (t.includes(k) ? 1 : 0), 0);
    if (s > score) {
      best = f;
      score = s;
    }
  }
  return best;
}

export const projectTypes = ["WordPress website", "WooCommerce store", "Shopify store", "Frontend development", "Digital marketing", "Job opportunity"];

// Homepage slider: one slide per role. `image` is a photo in public/hero;
// until a photo is added the slide uses its `tint` gradient.
export type HeroSlide = {
  slug: string;
  solid: string;
  outline: string;
  href: string;
  cta: string;
  image?: string;
  tint: string;
};

export const heroSlides: HeroSlide[] = [
  { slug: "web-developer", image: "/hero/web-developer.webp", solid: "Senior", outline: "Web Developer", href: "#work", cta: "View work",
    tint: "radial-gradient(circle at 75% 30%, #1f6f78 0%, transparent 55%), radial-gradient(circle at 20% 80%, #0d2c3a 0%, transparent 60%), #0b0f12" },
  { slug: "digital-marketer", image: "/hero/digital-marketer.webp", solid: "Digital", outline: "Marketer", href: "#services", cta: "Services",
    tint: "radial-gradient(circle at 25% 30%, #4b2a7a 0%, transparent 55%), radial-gradient(circle at 80% 75%, #1d1440 0%, transparent 60%), #0d0b14" },
  { slug: "ecommerce-expert", image: "/hero/ecommerce-expert.webp", solid: "E-commerce", outline: "Expert", href: "#work", cta: "View stores",
    tint: "radial-gradient(circle at 70% 70%, #7a3b16 0%, transparent 55%), radial-gradient(circle at 20% 25%, #2e1a0c 0%, transparent 60%), #120d0a" },
  { slug: "wordpress-specialist", image: "/hero/wordpress-specialist.webp", solid: "WordPress", outline: "Specialist", href: "#work", cta: "View work",
    tint: "radial-gradient(circle at 30% 65%, #1b4d7a 0%, transparent 55%), radial-gradient(circle at 80% 20%, #0f2440 0%, transparent 60%), #0a0d13" },
];
