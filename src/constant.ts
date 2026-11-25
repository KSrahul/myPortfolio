// All the words on the site live here, so updating the portfolio means editing
// this one file. Items marked "TODO" are placeholders to replace with your own.

export const profile = {
  name: "Rahul Alam",
  initials: "RA",
  role: "Frontend Engineer",
  years: "9+ Years",
  headline: "Building Scalable",
  headlineHighlight: "Web Experiences",
  stack: "React | Next.js 16 | Headless Frontend Architecture",
  // Put your photo in /public (e.g. /public/profile.jpg) and set its path here.
  // While it's empty, a circle with your initials shows instead.
  photo: "/profile-linkedin.jpg",
  // Put your CV in /public/resume.pdf. TODO: add the file.
  resumeUrl: "/resume.pdf",
  about: [
    "I'm a frontend engineer with 9+ years of experience building web applications from scratch and leading platform modernization, migration and revamp projects with React and Next.js.",
    "I'm strongest at headless architecture, REST API integration, performance optimization and building reusable components, and I like working closely with designers, product managers and backend teams to ship things people enjoy using.",
  ],
};

// Every page's address. Link to pages through this, never by typing the path.
export const pages = {
  home: "/",
  experience: "/experience",
  company: (id: string) => `/experience/${id}`,
  skills: "/skills",
  about: "/about",
  contact: "/contact",
};

// Where the light / dark choice is kept in the browser.
export const themeKey = "theme";

// Where you've worked, newest first. Each company gets its own page at
// /experience/<id>, with its projects shown as tabs. Written from your resume
// and LinkedIn profile.
export const experience: Company[] = [
  {
    id: "snapdeal",
    company: "Snapdeal (AceVector)",
    role: "Frontend Engineer",
    period: "Sep 2025 – Present",
    shortPeriod: "2025 – Present",
    logo: "/logos/snapdeal.jpg",
    link: { url: "https://www.snapdeal.com", label: "Visit website" },
    summary: "Leading frontend applications for the Seller Panel, Ad-tech and AdOps platforms, owning architecture, UI and deployments across all environments. Rebuilt three legacy monolithic apps (Ember.js, AngularJS, Java) from scratch, about two months each, as modern headless frontends on React, Next.js 16 and TypeScript, making it easier and faster to use, increasing adoption and simplifying seller operations.",
    details: [
      "Independently redesigned and migrated the Ads and Seller platforms from a legacy monolithic architecture (Ember.js, AngularJS, Java) to a modern headless architecture on React, Next.js and TypeScript, using SSR, SSG, RSC and CSR with REST API integration.",
      "Collaborate with backend teams on API design for the frontend, including a BFF pattern and custom tokenization to connect users with the frontend, and work with designers, product managers, business leaders and the CPTO to solve seller pain points.",
      "Built seller features for creating and managing ad campaigns, tracking KPIs (clicks, impressions, conversions, sales, spend, ROI) with Recharts, rendering thousands of products with TanStack Virtual, and taking Razorpay payments.",
      "Added in-app notifications that quickly tell sellers when an order is received, cancelled or returned.",
      "Built micro-frontends with React and Vite inside the legacy Ads Operations Portal, making business operations easier and more digital.",
      "Designed reusable UI components (popups, tabs, accordions, file uploads, select boxes) and custom hooks for SSR/RSC and client data fetching, reducing reliance on external libraries.",
      "Added frontend security: HSTS, CSP, clickjacking protection, secure cookies and XSS prevention.",
      "Work with the DevOps team on the frontend DNS and the Jenkins pipelines, and deploy the apps to production across all environments.",
    ],
    stats: [
      { value: "3", label: "Platforms led" },
      { value: "~25 → 97+", label: "Lighthouse score" },
      { value: "10–15 yrs", label: "Old apps replaced" },
    ],
    projects: [
      {
        id: "seller-panel",
        name: "Seller Panel",
        title: "The seller platform rebuilt from a legacy monolith to a headless frontend.",
        features: ["Orders, returns, payments and promotions", "Dashboard with ad performance charts", "Server rendering for fast first loads"],
        stack: ["React", "Next.js", "TypeScript", "TanStack Query", "Context API", "Ant Design", "Recharts"],
        // TODO: replace these three samples with your own recording and screenshots
        video: "/projects/sample-video.mp4",
        image: "/projects/sample-after.png",
        before: "/projects/sample-before.png",
      },
      {
        id: "adtech",
        name: "Ad-tech",
        title: "A self-serve ads platform where sellers create and track campaigns.",
        features: ["Campaign creation and management", "KPI tracking: clicks, impressions, conversions, sales, spend and ROI", "Razorpay payments"],
        stack: ["React", "Next.js", "TypeScript", "TanStack Query", "Recharts", "TanStack Virtual", "Razorpay"],
        // TODO: replace these three samples with your own recording and screenshots
        video: "/projects/sample-video.mp4",
        image: "/projects/sample-after.png",
        before: "/projects/sample-before.png",
      },
      {
        id: "adops",
        name: "AdOps",
        title: "Tools that make ads operations easier and more digital.",
        features: ["New features built as micro-frontends", "Inside the existing Ads Operations Portal", "Less manual work for business teams"],
        stack: ["React", "Vite", "TypeScript"],
        // TODO: replace these three samples with your own recording and screenshots
        video: "/projects/sample-video.mp4",
        image: "/projects/sample-after.png",
        before: "/projects/sample-before.png",
      },
    ],
    architecture: [
      { name: "Discuss", detail: "Business needs" },
      { name: "Design", detail: "Figma mockups" },
      { name: "Build", detail: "React / Next.js 16" },
      { name: "APIs", detail: "REST / BFF" },
      { name: "Deploy", detail: "Jenkins, frontend DNS" },
    ],
    performance: { score: 90, label: "Lighthouse score up from ~32 to 90+", points: ["Faster application load times", "Smoother interactions"], before: "/projects/snapdeal/lighthouse-before.png", after: "/projects/snapdeal/lighthouse-after.png" }, // TODO: replace the sample images
    impact: [
      {
        group: "Seller Panel",
        points: [
          "More sellers using it, especially new sellers, with a fast-loading panel and a modern look",
          "Easier business operations on desktop, the mobile site or as a PWA",
          "In-app notifications that quickly tell sellers when an order is received, cancelled or returned",
          "A safer panel, with HSTS, CSP, clickjacking protection, secure cookies and XSS prevention",
        ],
      },
      {
        group: "Ad-tech",
        points: [
          "Higher adoption among sellers, with a panel that is easy to use and understand",
          "Sellers run their ads on their own: create campaigns and track clicks, sales, spend and ROI",
          "Smooth product lists, even with thousands of products",
          "Sellers pay for their ads online through Razorpay",
        ],
      },
      {
        group: "AdOps",
        points: [
          "Internal campaign operations went from manual to digital",
          "Business teams run and track campaign operations in one place",
          "New features built as micro-frontends with React and Vite",
          "Delivered inside the existing Ads Operations Portal",
        ],
      },
    ],
  },
  {
    id: "eazydiner",
    company: "EazyDiner",
    role: "Frontend Engineer",
    period: "2019 – Sep 2025",
    shortPeriod: "2019 – 2025",
    logo: "/logos/eazydiner.webp",
    link: { url: "https://www.eazydiner.com", label: "Visit website" },
    summary: "Led the frontend of eazydiner.com from scratch across web and mobile, and delivered Postcard Resorts, Livetable and white-label dining platforms for Axis Bank and IndusInd Bank. Migrated the site from a PHP, Laravel and jQuery monolith to headless React and Next.js with SSR, SSG and CSR over REST APIs, focused on SEO and mobile performance, which sped up the site and increased website bookings.",
    details: [
      "Independently migrated and successfully deployed the eazydiner.com frontend from a monolithic PHP, Laravel and jQuery system to React and Next.js 12, building a standalone headless frontend with REST APIs and using SSR, SSG and CSR.",
      "After the migration, faster pages, better SEO and stronger performance increased search visibility and lifted website bookings.",
      "Built the site for web and mobile (m-Site) with React and Next.js 12, focused on SEO, mobile performance, schema, meta tags and page-level rendering.",
      "Postcard Resorts handles hotel bookings, Livetable lets restaurant owners manage bookings, deals and operations, and the white-label platform offers quick dining bookings on web and m-Site.",
      "Implemented SEO and security enhancements (CSP, HSTS, schema, meta tags) alongside the migration.",
      "Integrated payment gateways (JusPay in India, Telr in Dubai) and analytics tools (WebEngage, Google Tag Manager, Microsoft Clarity, Google Search Console) to guide product decisions.",
      "Built reusable components (popups, tabs, accordions, select boxes, inputs) to cut third-party dependencies, and reviewed code for interns and junior developers.",
      "Worked with product managers on booking growth, marketing and SEO teams on traffic, UI/UX teams on designs and backend teams on API needs.",
    ],
    stats: [
      { value: "55%+", label: "More bookings" },
      { value: "~21 → 65%+", label: "Core Web Vitals" },
      { value: "4", label: "Platforms delivered" },
    ],
    projects: [
      {
        id: "eazydiner",
        name: "EazyDiner",
        title: "eazydiner.com for discovering and booking restaurants, built from scratch for web and mobile.",
        features: ["Web and mobile site (m-Site)", "SEO: schema and meta tags", "Payments with JusPay (India) and Telr (Dubai)"],
        stack: ["React", "Next.js", "JavaScript"],
        // TODO: replace these three samples with your own recording and screenshots
        video: "/projects/sample-video.mp4",
        image: "/projects/sample-after.png",
        before: "/projects/sample-before.png",
      },
      {
        id: "postcard",
        name: "Postcard Resorts",
        title: "A platform for existing high-profile customers to book hotels online.",
        features: ["Online hotel and resort bookings", "Built and delivered end to end"],
        stack: [],
      },
      {
        id: "livetable",
        name: "Livetable",
        title: "A platform for restaurant owners to manage their business.",
        features: ["Manage bookings", "Manage deals", "Run day-to-day operations"],
        stack: ["React"],
      },
      {
        id: "white-label",
        name: "White-label",
        title: "A quick dining booking platform built for partner banks.",
        features: ["Built for Axis Bank and IndusInd Bank", "Web and mobile site"],
        stack: ["React", "Next.js"],
      },
    ],
    architecture: [
      { name: "Build", detail: "React / Next.js 12" },
      { name: "APIs", detail: "REST APIs" },
      { name: "Deploy", detail: "Jenkins, ArgoCD" },
      { name: "Rendering", detail: "SSR / SSG / CSR" },
    ],
    impact: [
      {
        group: "Eazydiner",
        points: [
          "After the migration, performance improved on both mobile and desktop",
          "Faster pages improved SEO and increased website bookings",
          "Payments through JusPay in India and Telr in Dubai",
          "Teams guide decisions with WebEngage, Clarity and Search Console data",
        ],
      },
      {
        group: "Postcard Resorts",
        points: [
          "A platform to book hotels online",
          "Made for existing high-profile customers",
          "Owned and delivered end to end",
        ],
      },
      {
        group: "Livetable",
        points: [
          "Restaurant owners manage their bookings in one place",
          "Restaurants create and manage their deals",
          "Daily restaurant operations run from a single panel",
        ],
      },
      {
        group: "White-label",
        points: [
          "Quick dining bookings for Axis Bank customers",
          "Quick dining bookings for IndusInd Bank customers",
          "Delivered on both web and the mobile site",
        ],
      },
    ],
    performance: { score: 65, label: "Core Web Vitals up from ~21% to 65%+", points: ["Better search visibility", "Schema, meta tags, CSP and HSTS added"], before: "/projects/eazydiner/lighthouse-before.png", after: "/projects/eazydiner/lighthouse-after.png" }, // TODO: replace the sample images

  },
  {
    id: "ampersand",
    company: "Ampersand Design",
    role: "Frontend Engineer",
    period: "Oct 2017 – Sep 2019",
    shortPeriod: "2017 – 2019",
    logo: "/logos/ampersand.png",
    link: { url: "https://www.linkedin.com/company/ampersand-design.io/", label: "View on LinkedIn" },
    summary: "Built responsive, production-ready brand and marketing websites for clients including Max Life Insurance, TQIW, LivFin, TrueMe and SBI Card, turning designs from the UI/UX team into clean, interactive interfaces. Customized and developed WordPress themes in PHP to fit each client's needs, and worked directly with clients, including at their offices, to deliver websites with accurate design and strong performance.",
    details: [
      "Customized and built WordPress themes in PHP to fit each client's specific needs.",
      "Worked closely with the UI/UX and design teams to turn visual designs into clean, interactive interfaces.",
      "Worked directly with external clients, including at their offices, on internal and customer-facing projects.",
      "Delivered brand and marketing websites for Max Life Insurance, TQIW, LivFin, TrueMe and SBI Card, checking performance and design accuracy.",
    ],
    stats: [
      { value: "7", label: "Client brands" },
      { value: "2 yrs", label: "At Ampersand" },
      { value: "WordPress", label: "Custom themes" },
    ],
    projects: [
      {
        id: "marketing-websites",
        name: "Brand & Marketing Websites",
        title: "Responsive brand and marketing websites for clients such as Max Life Insurance, TQIW, LivFin, TrueMe and SBI Card.",
        features: ["Pixel-perfect from design", "Custom WordPress themes in PHP", "Worked with clients directly, including at their offices"],
        stack: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap", "PHP", "WordPress"],
        // TODO: replace these three samples with your own recording and screenshots
        video: "/projects/sample-video.mp4",
        image: "/projects/sample-after.png",
        before: "/projects/sample-before.png",
      },
    ],
    architecture: [
      { name: "Design", detail: "UI/UX mockups" },
      { name: "Build", detail: "HTML / CSS / JS" },
      { name: "CMS", detail: "WordPress / PHP" },
    ],
    impact: [
      {
        group: "Websites",
        points: [
          "Responsive, production-ready brand and marketing websites",
          "Designs turned into clean, interactive pages",
          "Performance and design accuracy checked on every project",
        ],
      },
      {
        group: "WordPress themes",
        points: [
          "Custom themes built in PHP for each client",
          "Tailored to specific client and business requirements",
        ],
      },
      {
        group: "Client work",
        points: [
          "Worked directly with clients, including at their offices",
          "Delivered for Max Life Insurance, TQIW, LivFin, TrueMe and SBI Card",
          "Close work with the UI/UX and design teams",
        ],
      },
    ],
  },
];

// Skills, grouped.
export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "SCSS", "jQuery", "Ant Design", "Recharts", "TanStack Query", "TanStack Virtual", "Context API", "Jest"] },
  { group: "Architecture & Performance", items: ["Headless architecture", "Micro-frontends", "REST API integration", "SSR / SSG / RSC / CSR", "Core Web Vitals", "Lighthouse"] },
  { group: "Frontend Security", items: ["HSTS", "CSP", "Clickjacking protection", "HttpOnly and secure cookies", "XSS prevention"] },
  { group: "Analytics", items: ["WebEngage", "Microsoft Clarity", "Google Search Console", "Google Tag Manager"] },
  { group: "Deployment & Tools", items: ["Git", "Jenkins", "ArgoCD", "WordPress"] },
  { group: "Design & AI Tools", items: ["Figma", "Zeplin", "Cursor", "Kiro"] },
  { group: "Backend (APIs)", items: ["PHP / Laravel (intermediate)"] },
];

// Ways to reach you. TODO: add your GitHub link.
export const contact = {
  email: "rahul.alam9873@gmail.com",
  phone: "+91-9873364404",
  linkedin: "https://www.linkedin.com/in/rahulalam",
  github: "https://github.com/your-username",
};

// One company in your experience. "performance" and "impact" are optional:
// they only show when filled in.
export interface Company {
  id: string;
  company: string;
  role: string;
  period: string;
  shortPeriod: string;
  logo: string;
  summary: string;
  // A link to the company, shown beside the role. The label is the link's text.
  link: { url: string; label: string };
  // The full list of what you did here, shown in the "Read more" popup. Optional.
  details?: string[];
  // Up to three headline numbers shown beside the summary. Optional.
  stats?: { value: string; label: string }[];
  projects: Project[];
  architecture: { name: string; detail: string }[];
  // The page speed proof. "before" and "after" are Lighthouse screenshots and
  // "video" is a recording, all files in /public, e.g. "/projects/snapdeal/lighthouse-after.png".
  performance?: { score: number; label: string; points: string[]; before?: string; after?: string; video?: string };
  // What changed for users and the business, grouped by platform. Shown under the build steps. Optional.
  impact?: { group: string; points: string[] }[];
}

// One project shown as a tab on a company page. The optional links and media
// only show when filled in.
export interface Project {
  id: string;
  name: string;
  title: string;
  features: string[];
  stack: string[];
  // The new screen, a file in /public, e.g. "/projects/snapdeal/seller-panel-after.png".
  image?: string;
  // The old screen. When set, a Before | After switch shows on the project.
  before?: string;
  // A recording in /public, e.g. "/projects/snapdeal/seller-panel.mp4". It
  // plays in place of the new screen.
  video?: string;
  demoUrl?: string;
  caseStudyUrl?: string;
}
