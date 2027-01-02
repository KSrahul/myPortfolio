// All the words on the site live here, so updating the portfolio means editing
// this one file. Items marked "TODO" are placeholders to replace with your own.

export const profile = {
  name: "Rahul Alam",
  initials: "RA",
  role: "Senior Frontend Engineer",
  years: "9+ Years",
  // The industries you have worked in, shown as a count in About Me.
  industries: ["E-commerce", "Food-tech", "Design agency", "Banking", "Insurance", "Education"],
  // Your best Lighthouse score (the Snapdeal Seller Panel), shown in About Me.
  lighthouse: "97+",
  // Where you live, shown on the Contact page.
  location: "Gurgaon, India",
  headline: "Building",
  // The coloured part of the headline, one entry per line.
  headlineHighlight: ["Scalable", "Web Experiences"],
  stack: "Monolithic Apps → Headless Architecture | React | Next.js 16",
  // Put your photo in /public (e.g. /public/profile.jpg) and set its path here.
  // While it's empty, a circle with your initials shows instead.
  photo: "/profile-avatar.jpg",
  // The same photo on a light background, shown in light mode.
  photoLight: "/profile-avatar-light.jpg",
  // Your CV in /public. The file name is what visitors get when they download it.
  // Raise the "v" number each time you upload a new resume, so visitors get the
  // new file straight away instead of an old saved copy.
  resumeUrl: "/Rahul-Alam-Resume.pdf?v=10",
  about: [
    "I'm a senior frontend engineer with 9+ years of experience building web applications from scratch and leading platform migrations and revamps with React and Next.js 16.",
    "I'm strongest at headless architecture, REST API integration, performance optimization and building reusable components, and I like working closely with designers, product managers and backend teams to ship things people enjoy using.",
  ],
};

// The live site's address, used for search engines and link previews.
export const siteUrl = "https://www.rahulalam.dev";
// Every page's address. Link to pages through this, never by typing the path.
export const pages = {
  home: "/",
  experience: "/experience",
  company: (id: string) => `/experience/${id}`,
  // Skills, About and Contact are parts of the home page. The old /skills,
  // /about and /contact addresses lead to them (see next.config.ts).
  skills: "/#skills",
  about: "/#about",
  contact: "/#contact",
  // A blank test page: not in the menu or the sitemap, and
  // hidden from search engines.
  work: "/work",
};

// The Microsoft Clarity project ID, from the Clarity dashboard.
export const clarityId = "zj9qgu7y8n";

// Where the light / dark choice is kept in the browser.
export const themeKey = "theme";

// Where you've worked, newest first. Each company gets its own page at
// /experience/<id>, with its projects shown as tabs. Written from your resume
// and LinkedIn profile.
export const experience: Company[] = [
  {
    id: "snapdeal",
    company: "Snapdeal (AceVector)",
    role: "Senior Software Engineer - Frontend",
    cardRole: "Senior Frontend Engineer",
    period: "Sep 2025 – Present",
    shortPeriod: "2025 – Present",
    industry: "E-commerce",
    demoNote: "Demo recordings use dummy test data. Seller names, order values, numbers and product images are not real.",
    logo: "/logos/snapdeal.jpg",
    link: { url: "https://www.snapdeal.com", label: "Visit website" },
    summary: "Leading frontend engineering for the Seller, AdOps, and Ad-Tech web platforms, managing architecture, technical decisions, strategy, performance, and delivery. Collaborating with cross-functional teams and managing deployments. Migrated and redesigned the platforms from monolithic apps to headless frontend using React, Next.js 16 and TypeScript, resulting in faster, easier-to-use, interactive and modern platforms.",
    details: [
      "Impact | **After the migration and redesign**, the apps became headless, standalone, and independently deployable, with fast, reliable delivery and easier maintenance and upgrades. Lighthouse rose from ~32 to 97+. Listing, orders, and other seller processes became 64% faster, and seller adoption grew by 78%, especially among new sellers, with real-time order alerts and responsive multi-device support in fast, modern web applications.",
      "Migration | Led the migration and redesign of 3 legacy monolithic apps (10–15 years old), replacing the old frontend stack with modern headless frontends using React, Next.js 16, and TypeScript. Rebuilt each from scratch with full seller business continuity, utilizing REST APIs with SSR, SSG, RSC, and CSR.",
      "Seller features | Built seller-facing features for ad campaign creation, management and KPI tracking (Clicks, performance, Impressions, Conversions, Sales, Spend, ROI) using Recharts, rendered thousands of products smoothly with TanStack Virtual, and integrated Razorpay so sellers can pay for their ads online.",
      "Notifications & security | Added CTA and in-app notifications that alert sellers when an order is received, cancelled or returned, made the panel easy to use on desktop, tablet, mobile and as a PWA, and implemented frontend web security with HSTS, CSP, clickjacking protection, secure cookies and XSS attack prevention.",
      "AdOps micro-frontends | Built micro-frontends with React and Vite inside the legacy Ads Operations Portal, added step by step without touching its core, so business teams create, run and track bulk campaign operations on one page, with no manual work and no waiting on the product and tech teams for changes.",
      "Components & code quality | Designed custom reusable UI components and custom hooks for data fetching across SSR/RSC and CSR, reducing external dependencies, used across the app as core building blocks for faster delivery, with Jest unit tests and Husky hooks for formatting, commit messages, ESLint, and tests.",
      "Analytics, monitoring & rollout | Implemented in-house event tracking and Microsoft Clarity to see how sellers use the panel, and Grafana to monitor app logs and errors. Added a switch so sellers who had used the old panel for 10–15 years could move between the old and new panel at any time if they missed something.",
      "Collaboration | Work closely with UI/UX designers, Product Managers, DevOps on DNS, Jenkins pipelines and DDoS attack protection, backend teams on API design (including a BFF pattern and custom tokenization to connect users with the frontend), and business leaders and the CPTO on seller pain points.",
    ],
    stats: [
      { value: "3", label: "Platforms led", target: "projects" },
      { value: "~32 → 97+", label: "Lighthouse score", target: "performance" },
      { value: "10–15 yrs", label: "Old apps modernized" },
    ],
    tech: [
      { group: "Build", items: ["React", "Next.js 16", "TypeScript", "Vite", "Ant Design", "Recharts", "TanStack Virtual", "Context API", "PWA", "Headless frontend", "Micro‑frontends", "SSR / SSG / RSC / CSR", "REST APIs", "BFF", "Razorpay"] },
      { group: "Quality, security & Deploy", items: ["Jest", "ESLint", "Husky", "HSTS", "CSP", "Secure cookies", "XSS prevention", "DDoS protection (with DevOps)", "Git", "Jenkins", "DNS"] },
      { group: "Tools, AI & Tracking", items: ["Figma", "Microsoft Clarity", "In-house event tracking", "Grafana (log monitoring)", "Kiro (AWS)", "Cursor", "Codex"] },
    ],
    projects: [
      {
        id: "seller-panel",
        name: "Seller Panel",
        title: "The seller platform rebuilt from a legacy monolith to a headless frontend.",
        caseStudy: {
          challenge: "A legacy monolithic seller app (Ember.js, AngularJS, Java), tied up with a backend codebase on a different tech stack. 10–15 years old.",
          problems: [
            "Sellers often complained that the platform was really confusing, which slowed down listing, order processing and other business operations.",
            "Outdated design, a laggy UI and slow page loads, with a Lighthouse score of only ~32, hurt sellers' business.",
            "An old frontend tech stack was tightly coupled to a separate backend on a different stack, which made it hard to maintain and upgrade.",
            "New sellers wanted a fast-loading, modern platform with a mobile site alongside the desktop panel, so they could accept and process orders and handle other business operations on any device.",
            "Sellers who had used the old panel for 10–15 years needed to find things easily and keep working without help.",
          ],
          challenges: [
            "Move the whole platform in one go in 2 months, with backend, design and DevOps working together across desktop, tablet and mobile.",
            "Test every seller flow with QA, UAT and business stakeholders before release, so all pages and business revenue worked properly, as before.",
            "Keep business logic, seller revenue and daily work all intact while every screen was redesigned, so sellers could keep working.",
            "Bring design, backend, QA and DevOps into one plan: BFF and tokenization for APIs, UI mockups, tests, and a separate DNS and Jenkins pipeline.",
            "Add a switch button that clears the session and takes sellers back to the old panel if they hit a problem, especially sellers used to the old panel.",
          ],
          role: "Led the migration to React and Next.js 16 as a headless frontend, using the existing REST APIs with backend changes where needed, and redesigned the UI. Owned the entire frontend platform, from architecture and UI to deployments across all environments, working with backend teams, designers, product managers, business leaders and the CPTO.",
          decisions: [
            "Rebuilt it from scratch as a headless frontend on React, Next.js 16 and TypeScript, with speed, frontend architecture and UI as the top priorities, so everyday business tasks like listing and order processing feel interactive, fast and smooth.",
            "Used SSR, SSG, RSC and CSR with REST APIs, through a BFF pattern and custom tokenization.",
            "Built reusable in-house UI components like popups, tabs, accordions, file uploads, select boxes and more, plus hooks for server and client data fetching, used across the whole app with less dependence on external libraries.",
            "Added HSTS, CSP, clickjacking protection, secure cookies and XSS prevention, and worked with DevOps on DDoS attack protection.",
            "Added a switch so sellers could move between the old and new panel at any time, if they missed something or got confused.",
            "Gave the frontend its own DNS and Jenkins pipeline, separate from the backend, working with DevOps.",
          ],
          result: "The apps became headless, standalone, and independently deployable, with fast, reliable delivery and easier maintenance and upgrades. Lighthouse rose from ~32 to 97+. Listing, orders, and other seller processes became 64% faster, and seller adoption grew by 78%, especially among new sellers, with real-time order alerts and responsive multi-device support in fast, modern web applications.",
        },
        features: [
          "Dashboard with sales, orders and payments.",
          "Orders, catalog, listings and returns.",
          "Promotions, ads, reports and performance.",
          "In-app notifications, and support to raise and track queries.",
        ],
        stack: ["React", "Next.js 16", "TypeScript", "TanStack Virtual", "Context API", "SSR / SSG / CSR / RSC", "Ant Design", "Recharts", "Jest", "ESLint", "Husky"],
        // A screen recording of the seller panel, shown with test data.
        video: "/projects/snapdeal/seller-panel-v5.mp4",
        poster: "/projects/snapdeal/seller-panel-cover-v5.jpg",
        // The recording is a little wider than 16:9, so the box takes its shape.
        mediaRatio: "3456 / 1992",
        // After the recording: the panel's pages, all with test data. Full
        // pages scroll inside the box.
        gallery: [
          { src: "/projects/snapdeal/seller-panel-dashboard-full-page.jpg", label: "Dashboard", fullPage: true },
          { src: "/projects/snapdeal/seller-panel-orders.jpg", label: "Orders" },
          { src: "/projects/snapdeal/seller-panel-payments-full-page.jpg", label: "Payments", fullPage: true },
          { src: "/projects/snapdeal/seller-panel-reports-full-page.jpg", label: "Reports", fullPage: true },
          { src: "/projects/snapdeal/seller-panel-performance-full-page.jpg", label: "Performance", fullPage: true },
          { src: "/projects/snapdeal/seller-panel-support-full-page.jpg", label: "Support", fullPage: true },
          { src: "/projects/snapdeal/seller-panel-support-query.jpg", label: "Support query" },
          { src: "/projects/snapdeal/seller-panel-support-chat.jpg", label: "Support chat" },
          { src: "/projects/snapdeal/seller-panel-support-faq-full-page.jpg", label: "Support FAQ", fullPage: true },
        ],
      },
      {
        id: "adtech",
        name: "Ad-tech",
        title: "A self-serve ads platform where sellers create and track campaigns.",
        caseStudy: {
          challenge: "The Ads platform ran on a legacy monolithic architecture (Ember.js, AngularJS, Java).",
          problems: [
            "Sellers had to ask the Snapdeal team to manage their campaigns for them before ads could go live.",
            "The old panel was difficult to understand and slow to load, which made everyday campaign work frustrating.",
            "Sellers found the campaign screens confusing and didn't know how to run their ad operations without help.",
            "Thousands of products and KPI charts had to stay fast, accurate and easy to read, even with large product catalogues.",
            "Sellers needed to create campaigns, add payments, track results and download reports on their own, without waiting on another team.",
          ],
          challenges: [
            "Rebuild a live ads platform within 2 months, while sellers kept running campaigns and paying for ads.",
            "Keep thousands of product rows and KPI charts smooth and accurate, using existing APIs with a BFF pattern and custom tokenization without disrupting live campaigns.",
            "Turn confusing screens into a self-serve flow sellers could use without help.",
            "Give sellers one place to create campaigns, add Razorpay payments and track results.",
            "Add a switch button that clears the current session and returns sellers to the old panel if they hit an issue, especially long-time sellers.",
          ],
          role: "Redesigned and migrated it on my own, working with backend teams on the APIs, and with designers, product managers and business leaders on seller pain points.",
          decisions: [
            "Rebuilt it from scratch as a headless frontend on React, Next.js and TypeScript.",
            "Designed the APIs with the backend team, using a BFF pattern and custom tokenization to connect users with the frontend.",
            "Drew the KPI charts (clicks, impressions, conversions, sales, spend, ROI) with Recharts.",
            "Used TanStack Virtual so lists with thousands of products stay smooth.",
            "Took payments for ads through Razorpay.",
          ],
          result: "More individual sellers use the platform, and they run their operations on their own. Sellers happily adopted it, and now create campaigns, add payments to run them, track them and download reports on their own, on a faster, modern panel.",
        },
        features: ["Campaign creation and management.", "KPI tracking: clicks, impressions, conversions, sales, spend and ROI.", "Smooth product lists, even with thousands of products.", "Razorpay payments to top up the ad balance."],
        stack: ["React", "Next.js 16", "TypeScript", "Ant Design", "Recharts", "TanStack Virtual", "Context API", "Razorpay", "SSR / SSG / CSR / RSC", "Jest", "ESLint", "Husky"],
        // A screen recording of the ads panel, shown with test data.
        video: "/projects/snapdeal/adtech.mp4",
        poster: "/projects/snapdeal/adtech-thumb.jpg",
        // The recording is a little wider than 16:9, so the box takes its shape.
        mediaRatio: "3456 / 1810",
        gallery: [
          { src: "/projects/snapdeal/adtech-create-campaign.jpg", label: "Create campaign" },
          { src: "/projects/snapdeal/adtech-wallet.jpg", label: "Ads wallet" },
          { src: "/projects/snapdeal/adtech-select-products.jpg", label: "Select catalog" },
        ],
      },
      {
        id: "adops",
        name: "AdOps",
        title: "Tools that make ads operations easier and more digital.",
        caseStudy: {
          challenge: "An old internal portal (the Ads Operations Portal) on a legacy stack, used by the business team to run campaign operations on behalf of sellers.",
          problems: [
            "The business team needed new features and pages in a modern design, which the old portal couldn't support.",
            "For bulk campaign operations, the business team had to go to the product and tech teams.",
            "That meant manual work and waiting on other teams.",
          ],
          challenges: [
            "New pages in the latest design had to work inside the old codebase, without touching its core.",
            "The portal was an old monolithic app on a different frontend tech stack, coupled with the backend codebase.",
          ],
          role: "Built new pages and features in the latest design as micro-frontends, and added them into the old portal step by step.",
          decisions: [
            "Revamped the portal step by step instead of rebuilding it all at once, since it's an internal tool the business team uses every day.",
            "Built each new page as a micro-frontend with React and Vite.",
            "Added them inside the old codebase, so the core stayed untouched.",
            "Put all campaign operations on one page, done digitally.",
          ],
          result: "The business team runs campaign operations on their own, with no manual work and no waiting on other teams.",
        },
        features: ["New features built as micro-frontends.", "Inside the existing Ads Operations Portal.", "Bulk campaign creation and tracking in one place.", "Less manual work for business teams, with campaign operations moved from manual to digital."],
        stack: ["React", "Vite", "TypeScript", "Micro-frontends", "Jest", "ESLint", "Husky"],
        // The bulk campaign page inside the Ads Operations Portal. The
        // portal's totals and user name at the top right are hidden.
        image: "/projects/snapdeal/adops-bulk-campaign.jpg",
        imageLabel: "Bulk create campaigns",
        // The screenshot is a little wider than 16:9, so the box takes its shape.
        mediaRatio: "3452 / 1810",
      },
    ],
    architecture: [
      { name: "Discuss", detail: "Business needs" },
      { name: "Design", detail: "Figma mockups" },
      { name: "Build", detail: "React / Next.js 16 / Vite" },
      { name: "APIs", detail: "REST / BFF" },
      { name: "Deploy", detail: "Jenkins, frontend DNS" },
    ],
    // Lighthouse reports for the seller panel pages, one slide each.
    performance: {
      score: 97,
      label: "Lighthouse score up from ~32 to 97+",
      points: ["Faster application load times.", "Smoother interactions."],
      // The full Lighthouse report for each seller panel page, scrollable.
      // Each report shows the page address it was run on, at the top.
      gallery: [
        { src: "/projects/snapdeal/lighthouse-report-dashboard-v2.jpg", label: "Lighthouse · Dashboard", fullPage: true },
        { src: "/projects/snapdeal/lighthouse-report-orders-v2.jpg", label: "Lighthouse · Orders", fullPage: true },
        { src: "/projects/snapdeal/lighthouse-report-catalog-v2.jpg", label: "Lighthouse · Catalog", fullPage: true },
        { src: "/projects/snapdeal/lighthouse-report-promotions-v2.jpg", label: "Lighthouse · Promotions", fullPage: true },
        // The old ads panel (30) above the new one (97). The account name is
        // blurred, and the Mac's menu bar (date and time) is cut off.
        { src: "/projects/snapdeal/lighthouse-ads-before-after.jpg", label: "Lighthouse · Ads, old vs new", fullPage: true },
        { src: "/projects/snapdeal/lighthouse-report-payments-v2.jpg", label: "Lighthouse · Payments", fullPage: true },
        { src: "/projects/snapdeal/lighthouse-report-reports-v2.jpg", label: "Lighthouse · Reports", fullPage: true },
        { src: "/projects/snapdeal/lighthouse-report-performance-v2.jpg", label: "Lighthouse · Performance", fullPage: true },
        { src: "/projects/snapdeal/lighthouse-report-support-v2.jpg", label: "Lighthouse · Support", fullPage: true },
        { src: "/projects/snapdeal/lighthouse-report-faq-v2.jpg", label: "Lighthouse · FAQ", fullPage: true },
      ],
    },
    impact: [
      {
        group: "Seller Panel",
        status: "Live",
        points: [
          "Migrated and fully redesigned the entire 10–15-year-old platform from scratch into a headless web frontend that is new, modern, fast-loading and easy for all sellers to use.",
          "Listing, orders, reports, and other seller flows became 64% faster, and total seller adoption grew by 78%, especially among new sellers, with real-time order alerts.",
          "Easier business operations on desktop, tablet, the mobile site or as a PWA, with in-app notifications for orders received, cancelled or returned.",
          "Made the platform safer, with HSTS, CSP, clickjacking protection, secure cookies and XSS prevention, plus DDoS protection set up by working with the DevOps team.",
          "Safe releases with Jest unit tests, ESLint, Husky checks and Grafana log monitoring.",
        ],
      },
      {
        group: "Ad-tech",
        status: "Live",
        points: [
          "Fully rebuilt the entire 10–15-year-old ads platform from the very start as a headless web frontend that is fresh, modern, quick to load and simple for every seller to use.",
          "The ad creation, management, tracking and launch process became 67% faster on an easy-to-use, clean and fast platform, with higher adoption by individual sellers.",
          "Sellers no longer ask the Snapdeal team to manage their ads: they create campaigns and track clicks, sales, spend and ROI on their own.",
          "Product lists stay smooth to scroll, even with thousands of products across many pages.",
          "Sellers pay for their ads online through Razorpay, adding money to their ad balance to keep campaigns running.",
        ],
      },
      {
        group: "AdOps",
        status: "Live",
        points: [
          "Shipped new modern pages and features as micro-frontends built with React and Vite, rebuilding the live Ads Operations Portal step by step.",
          "Internal campaign operations went from manual to digital, with less manual work for business teams.",
          "Business teams create, run and track all their campaign operations in one place, on a modern, easy-to-use page.",
          "Bulk campaign operations no longer wait on the product and tech teams, so business teams now make bulk changes on their own, any time they need to.",
          "Each new part was added inside the legacy portal without touching its core, so live campaign work for sellers never had to stop.",
        ],
      },
    ],
  },
  {
    id: "eazydiner",
    company: "EazyDiner",
    role: "Senior Frontend Engineer",
    period: "Oct 2019 – Sep 2025",
    shortPeriod: "2019 – 2025",
    industry: "Food-tech · Dining",
    logo: "/logos/eazydiner.webp",
    link: { url: "https://www.eazydiner.com", label: "Visit website" },
    summary: "Led the frontend of eazydiner.com from scratch across web and mobile, and delivered Postcard Resorts, Livetable and white-label dining platforms for Axis Bank and IndusInd Bank. Migrated the site from a PHP, Laravel and jQuery monolith to headless React and Next.js with SSR, SSG and CSR over REST APIs, focused on SEO and mobile performance, which sped up the site, boosted rankings and increased website bookings.",
    details: [
      "Impact | **Post-migration**, the app became a separate, self-contained frontend with independent releases, and much easier day-to-day updates, and bug fixes; SEO and security upgrades (Schema, meta tags, CSP, HSTS) raised Lighthouse from ~21 to 96+, bringing 73% of new users from search and growing monthly web bookings by 68%+ (from ~₹5.4L to ~₹9.07L), while making the mobile site look and feel like the EazyDiner native mobile app.",
      "Migration | Led the migration and deployment of the eazydiner.com frontend from a monolithic PHP/Laravel/jQuery system to React and Next.js 12, building a standalone headless frontend using SSR, SSG and CSR with REST APIs, while keeping all existing SEO rankings, bookings and revenue safe.",
      "Platforms | Owned and delivered multiple production platforms: Postcard Resorts for online hotel bookings, Livetable for restaurant owners to manage bookings, deals and daily operations, and a white-label quick dining booking platform for Axis Bank and IndusInd Bank on both web and m‑Site.",
      "White-label portals | Delivered the white-label dining portals for Axis Bank and IndusInd Bank on a tight one-week deadline, building the Laravel APIs and PHP routes that feed the frontend and hosting each portal on its own subdomain, so bank employees across India book restaurant tables online for dining out.",
      "Payments & analytics | Integrated payment gateways (JusPay in India, Telr in Dubai) and analytics tools (WebEngage, Google Tag Manager, Microsoft Clarity, Google Search Console) to monitor user behavior and guide product improvements, so marketing and SEO teams decide with real data on users and traffic.",
      "Components & code quality | Built reusable components (Popups, Tabs, Accordions, Select Boxes) with Jest unit tests, set up Husky hooks for formatting, commit messages, ESLint and tests, deployed releases using Jenkins and ArgoCD, and reviewed code for interns and junior developers on best practices.",
      "Collaboration | Collaborated closely with Product Managers on booking growth, Marketing teams on user behavior using WebEngage and Clarity, SEO teams on organic traffic using Search Console, UI/UX teams on production-ready interfaces, and Backend teams on API requirements and integrations.",
    ],
    stats: [
      { value: "68%+", label: "More bookings" },
      { value: "~21 → 96+", label: "Lighthouse score", target: "performance" },
      { value: "4", label: "Platforms delivered", target: "projects" },
    ],
    tech: [
      { group: "Build", items: ["React", "Next.js 12", "JavaScript", "Headless frontend", "SSR / SSG / CSR", "REST APIs", "PHP", "Laravel", "JusPay", "Telr"] },
      { group: "Quality, SEO, security & Deploy", items: ["Jest", "ESLint", "Husky", "Schema", "Meta tags", "CSP", "HSTS", "Git", "Jenkins", "ArgoCD"] },
      { group: "Tools, AI & Tracking", items: ["Zeplin", "WebEngage", "Google Tag Manager", "Microsoft Clarity", "Google Search Console", "Cursor"] },
    ],
    projects: [
      {
        id: "eazydiner",
        name: "EazyDiner",
        title: "eazydiner.com for discovering and booking restaurants, built from scratch for web and mobile.",
        caseStudy: {
          challenge: "A legacy monolithic website (PHP, Laravel, jQuery) for discovering and booking restaurants, with the frontend and backend in one codebase, serving users on both web and mobile.",
          problems: [
            "The website brought in little business, because slow page loads meant low visibility on search engines and more users leaving before they booked.",
            "Outdated designs with a Lighthouse score of only ~21, and a mobile site that didn't look or feel like the EazyDiner mobile app.",
            "An old jQuery frontend, tightly coupled with the PHP / Laravel backend in one codebase, which made it difficult to upgrade and maintain.",
            "Without shared REST APIs, backend changes didn't reach every platform from one place, so the website often fell out of sync with the others.",
          ],
          challenges: [
            "Migrate and redesign the entire platform in one go, largely on my own, for both the website and the mobile site, including payments, SEO and analytics.",
            "Keep the existing business logic, bookings and revenue untouched, as the site was live and taking bookings every day.",
            "Keep the existing SEO rankings safe during the move, so search traffic and bookings didn't drop while the new site went live.",
            "Make the mobile site look and feel like the EazyDiner native app, so the move felt familiar to users.",
          ],
          role: "Built the new frontend from scratch and led the migration to React and Next.js 12 as a headless frontend, using REST APIs shared with the other platforms, and redesigned the UI for the website and mobile site. Owned the entire frontend platform, from architecture and UI to SEO and payments, working with product managers on bookings, marketing and SEO teams on traffic, UI/UX teams on designs and backend teams on APIs.",
          decisions: [
            "Moved to a standalone headless frontend on React and Next.js 12, talking to REST APIs.",
            "Mixed SSR, SSG and CSR, with a focus on SEO and mobile speed.",
            "Added schema, meta tags, CSP and HSTS alongside the migration.",
            "Integrated JusPay for India and Telr for Dubai.",
            "Added WebEngage, Google Tag Manager, Clarity and Search Console so product decisions came from real data.",
            "Built reusable components to cut third-party libraries, and reviewed code for interns and junior developers.",
          ],
          result: "The app became a separate, self-contained frontend with independent releases, and much easier day-to-day updates, and bug fixes; SEO and security upgrades (Schema, meta tags, CSP, HSTS) raised Lighthouse from ~21 to 96+, bringing 73% of new users from search and growing monthly web bookings by 68%+ (from ~₹5.4L to ~₹9.07L), while making the mobile site look and feel like the EazyDiner native mobile app.",
        },
        features: [
          "Built from scratch for web and mobile site (m-Site).",
          "Migrated from a PHP / Laravel monolith to headless Next.js.",
          "SEO with schema and meta tags for search visibility.",
          "Payments with JusPay (India) and Telr (Dubai).",
        ],
        stack: ["React", "Next.js 12", "JavaScript", "SSR / SSG / CSR", "REST APIs", "Jest", "ESLint", "Husky"],
        // A screen recording of eazydiner.com, then full pages of the site,
        // shown scrollable. Its Lighthouse reports are in the Page Speed
        // section further down, so they aren't repeated here.
        links: [{ label: "Visit site", url: "https://www.eazydiner.com" }],
        video: "/projects/eazydiner/eazydiner-demo-v2.mp4",
        poster: "/projects/eazydiner/eazydiner-cover-v2.jpg",
        // The recording is a little taller than 16:9, so the box takes its shape.
        mediaRatio: "3456 / 1904",
        image: "/projects/eazydiner/eazydiner-listing-full-page.jpg",
        imageLabel: "Restaurant listing",
        imageFullPage: true,
        gallery: [
          { src: "/projects/eazydiner/eazydiner-restaurant-full-page.jpg", label: "Restaurant page", fullPage: true },
          { src: "/projects/eazydiner/eazydiner-prime-full-page.jpg", label: "Prime membership", fullPage: true },
        ],
      },
      {
        id: "white-label",
        name: "White-label",
        title: "A quick dining booking platform built for partner banks.",
        caseStudy: {
          challenge: "A static site on a PHP, Laravel and jQuery monolith, set up by the backend team. EazyDiner had just partnered with IndusInd Bank and Axis Bank.",
          problems: [
            "The banks had no dining platform of their own for their employees.",
            "Employees across India had no single place to pick a city and book a table for dining out.",
          ],
          challenges: [
            "Deliver a portal quickly, within a week.",
            "Build it inside the old monolithic setup, on the same frontend and backend as the main EazyDiner website.",
          ],
          role: "Led these platforms using the same designs, working with UI/UX teams on designs. Built the APIs in Laravel to pass data to the frontend, and created the routes in the PHP / Laravel setup.",
          decisions: [
            "Stayed on the same project architecture, for quick delivery.",
          ],
          result: "Set up a subdomain for each bank, hosted the portals there and shared the links, so bank employees across India now book restaurant tables for dining out.",
        },
        features: ["Quick dining bookings for bank employees.", "Built for Axis Bank and IndusInd Bank.", "Delivered on web and mobile site (m-Site)."],
        stack: ["React", "Next.js 12", "SSR / SSG / CSR", "Jest", "ESLint", "Husky"],
        links: [
          { label: "Axis Bank", url: "https://dining.eazydiner.com/axisbank" },
          { label: "IndusInd Bank", url: "https://dining.eazydiner.com/indusind" },
          { label: "IndusInd dining voucher", url: "https://dining.eazydiner.com/indusind-dining-voucher" },
        ],
        // Full pages of the bank portals, shown scrollable.
        image: "/projects/white-label/white-label-axisbank-full-page.jpg",
        // Same box shape as the EazyDiner and Postcard recordings, so the page
        // doesn't move when switching tabs.
        mediaRatio: "3456 / 1904",
        imageLabel: "Axis Bank",
        imageFullPage: true,
        gallery: [
          { src: "/projects/white-label/white-label-axisbank-search.jpg", label: "Axis Bank · Restaurant search" },
          { src: "/projects/white-label/white-label-axisbank-book.jpg", label: "Axis Bank · Book a table" },
          { src: "/projects/white-label/white-label-indusind-full-page.jpg", label: "IndusInd Bank", fullPage: true },
          { src: "/projects/white-label/white-label-indusind-dining-voucher-full-page.jpg", label: "IndusInd dining voucher", fullPage: true },
        ],
      },
      {
        id: "livetable",
        name: "Livetable",
        title: "A platform for restaurant owners to manage their business.",
        caseStudy: {
          challenge: "The site ran on a PHP, Laravel and jQuery monolith.",
          problems: [
            "Outdated designs and slow page loads.",
            "Restaurant partners complained that the panel was very slow to load, and every operation took time.",
          ],
          challenges: [
            "Migrate and revamp the entire platform in one go.",
            "Keep the existing business logic, impact and revenue untouched.",
            "Add messages and in-app notifications for partners' bookings and reservations.",
          ],
          role: "Led the entire platform, built it from scratch and migrated it on my own, working with product managers on bookings and reservations, UI/UX teams on designs and backend teams on APIs.",
          decisions: [
            "Moved to a standalone headless frontend on React and Next.js 12, talking to REST APIs.",
            "Revamped the design along with the move.",
          ],
          result: "The platform was rebuilt as a headless frontend, and restaurant owners now do their daily operations faster and more often.",
        },
        features: ["Manage restaurant bookings in one place.", "Create and manage deals.", "Run daily operations from a single panel."],
        stack: ["React", "Next.js 12", "SSR / SSG / CSR", "Jest", "ESLint", "Husky"],
        links: [{ label: "Visit site", url: "https://www.livetableapp.com/" }],
        // The whole home page of livetableapp.com, shown scrollable.
        image: "/projects/livetable/livetable-full-page.jpg",
        // Same box shape as the EazyDiner and Postcard recordings, so the page
        // doesn't move when switching tabs.
        mediaRatio: "3456 / 1904",
        imageLabel: "Home page",
        imageFullPage: true,
      },
      {
        id: "postcard",
        name: "Postcard Resorts",
        title: "A platform for existing high-profile customers to book hotels online.",
        caseStudy: {
          challenge: "A static site on a PHP, Laravel and jQuery monolith, set up by the backend team. EazyDiner's premium customers had asked for a way to book hotels online.",
          problems: [
            "Premium customers had no way to book hotels online.",
            "Every booking was a manual request to the company.",
          ],
          challenges: [
            "Deliver both the mobile site and the desktop site within 15 days.",
            "Work within the existing monolithic architecture.",
          ],
          role: "Led the entire product, kept the same architecture and built the static site, working with product managers on bookings, UI/UX teams on designs and backend teams on APIs.",
          decisions: [
            "Built on the same project the backend team had set up, instead of starting a new one.",
            "Kept the frontend tied to that project, since the site was only for a limited group of premium customers.",
          ],
          result: "The site went live and was sent to each customer, who now book their hotels online on the mobile or desktop site, with no manual requests.",
        },
        features: ["Online hotel and resort bookings.", "Made for existing high-profile customers.", "Owned and delivered end to end."],
        stack: ["PHP", "Laravel", "jQuery", "Vue.js"],
        // A screen recording of postcardresorts.com, then the whole hotel page
        // of The Postcard in the Durrung Tea Estate, shown scrollable.
        links: [{ label: "Visit site", url: "https://www.postcardresorts.com" }],
        video: "/projects/postcard/postcard-demo-v2.mp4",
        poster: "/projects/postcard/postcard-cover-v2.jpg",
        // The recording is a little taller than 16:9, so the box takes its shape.
        mediaRatio: "3456 / 1904",
        image: "/projects/postcard/postcard-full-page.jpg",
        imageLabel: "Hotel page",
        imageFullPage: true,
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
        group: "EazyDiner",
        status: "Live",
        points: [
          "After the migration, pages load much faster on both mobile and desktop, with the Lighthouse score up from ~21 to 96+.",
          "Faster pages and better SEO increased search visibility and lifted website bookings by 68%+.",
          "Diners in India and Dubai pay online through JusPay and Telr, on both the website and the mobile site.",
          "Marketing and SEO teams guide decisions with WebEngage, Clarity and Search Console data on users and traffic.",
        ],
      },
      {
        group: "Postcard Resorts",
        status: "Live",
        points: [
          "High-profile customers book their stays at hotels and resorts online, directly on the Postcard website.",
          "Guests browse every Postcard hotel across destinations from one site, and pick where to stay.",
          "Each hotel page shows its rooms, experiences, dining and how to get there, so guests can plan the stay.",
          "Owned and delivered end to end, from the first design to the live website.",
        ],
      },
      {
        group: "Livetable",
        status: "Live",
        points: [
          "Restaurant owners see and manage all their table bookings in one place, on the Livetable panel.",
          "Restaurants create, update and manage their own deals from the same panel.",
          "Daily restaurant operations, from bookings to deals, run from a single panel.",
        ],
      },
      {
        group: "White-label",
        status: "Live",
        points: [
          "Axis Bank employees book restaurant tables quickly, on a dining platform built for the bank.",
          "IndusInd Bank employees get the same quick dining bookings, on a platform made for their bank.",
          "Delivered on both the website and the mobile site, so bank employees can book from any device.",
        ],
      },
    ],
    performance: { score: 96, label: "Lighthouse score up from ~21 to 96+", points: ["Better search visibility.", "Schema, meta tags, CSP and HSTS added."], after: "/projects/eazydiner/eazydiner-lighthouse.png", afterLabel: "Lighthouse · Home page", gallery: [{ src: "/projects/eazydiner/eazydiner-lighthouse-listing.png", label: "Lighthouse · Restaurant listing" }, { src: "/projects/eazydiner/eazydiner-lighthouse-restaurant.png", label: "Lighthouse · Restaurant page" }] },

  },
  {
    id: "ampersand",
    company: "Ampersand Design",
    role: "Frontend Engineer",
    period: "Oct 2017 – Sep 2019",
    shortPeriod: "2017 – 2019",
    industry: "Design agency",
    logo: "/logos/ampersand.png",
    link: { url: "https://www.linkedin.com/company/ampersand-design.io/", label: "View on LinkedIn" },
    summary: "Built responsive, production-ready brand and marketing websites for clients including Max Life Insurance, TQIW, LivFin, TrueMe, SBI Card and Suket Dhir, turning designs from the UI/UX team into clean, interactive interfaces. Customized and developed WordPress themes in PHP to fit each client's needs, and worked directly with clients, including at their offices, to deliver websites with accurate design and strong performance.",
    details: [
      "WordPress themes | Customized and built WordPress themes in PHP to fit each client's specific needs.",
      "Design collaboration | Worked closely with the UI/UX and design teams to turn visual designs into clean, interactive interfaces.",
      "Client work | Worked directly with external clients, including at their offices, on internal and customer-facing projects.",
      "Websites delivered | Delivered brand and marketing websites for Max Life Insurance, TQIW, LivFin, TrueMe and SBI Card, checking performance and design accuracy.",
    ],
    stats: [
      { value: "8", label: "Client brands" },
      { value: "2 yrs", label: "At Ampersand" },
      { value: "WordPress", label: "Custom themes" },
    ],
    tech: [
      { group: "Build", items: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap", "PHP", "WordPress"] },
      { group: "Tools", items: ["Zeplin"] },
    ],
    projects: [
      {
        id: "marketing-websites",
        name: "Brand & Marketing Websites",
        title: "Responsive brand and marketing websites for clients such as Max Life Insurance, TQIW, LivFin, TrueMe and SBI Card.",
        features: ["Pixel-perfect from design.", "Custom WordPress themes in PHP.", "Worked with clients directly, including at their offices."],
        stack: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap", "PHP", "WordPress"],
        // No recording or screenshots, so the picture box shows a
        // "View Projects" button that opens this list of live websites.
        links: [
          { label: "SBI Card", url: "https://www.sbicard.com/" },
          { label: "Axis Max Life Insurance", url: "https://www.axismaxlife.com/" },
          { label: "RJ Corp", url: "https://www.rjcorp.in/" },
          { label: "TQIW", url: "https://tqiw.org/" },
          { label: "truMe", url: "https://www.trume.in/" },
          { label: "LivFin", url: "https://livfin.com/" },
          { label: "Suket Dhir", url: "https://www.suketdhir.com/" },
          // { label: "&ratio", url: "https://www.andratio.co.uk/" },
          // { label: "China India Foundation", url: "https://chinaindiafoundation.org/" },
          // Built but never launched; kept on GitHub Pages to show the work.
          { label: "SM (demo, not launched)", url: "https://ksrahul.github.io/SM/" },
        ],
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
          "Brands launched responsive, production-ready websites that work well on desktop and mobile.",
          "Each UI/UX design became a clean, interactive page, pixel-perfect to its mockup.",
          "Every site was checked for performance and design accuracy before it went live for the client.",
          "Visitors get the same brand look and feel on every page, on whatever screen size they use.",
        ],
      },
      {
        group: "WordPress themes",
        points: [
          "Each client got a custom WordPress theme built in PHP, made for their own brand.",
          "Themes were tailored to each client's specific business requirements and content.",
          "Client teams update their own site content through WordPress, using the custom theme.",
          "Every theme followed its design closely, so the site matched what the client approved.",
        ],
      },
      {
        group: "Client work",
        points: [
          "Worked directly with clients, including at their offices, to deliver what they needed.",
          "Delivered websites for Max Life Insurance, SBI Card, TQIW, LivFin and TrueMe.",
          "Close work with the UI/UX and design teams kept every site true to its approved design.",
          "Both internal and customer-facing projects were delivered for each client, on brand.",
        ],
      },
    ],
  },
];

// Skills, grouped.
export const skills = [
  { group: "Frontend", items: ["React", "Next.js 16", "TypeScript", "JavaScript", "HTML", "CSS", "SCSS", "jQuery", "Ant Design", "Recharts", "TanStack Virtual", "Context API", "Jest", "ESLint", "Husky"] },
  { group: "Architecture & Performance", items: ["Headless architecture", "Micro-frontends", "REST API integration", "SSR / SSG / RSC / CSR", "Core Web Vitals", "Lighthouse"] },
  { group: "Analytics & Monitoring", items: ["WebEngage", "Microsoft Clarity", "Google Search Console", "Google Tag Manager", "Grafana"] },
  { group: "Frontend Security", items: ["HSTS", "CSP", "Clickjacking protection", "HttpOnly and secure cookies", "XSS prevention"] },
  { group: "Backend & Deployment", items: ["Git", "Jenkins", "ArgoCD", "WordPress", "PHP / Laravel (intermediate)"] },
  { group: "Design & AI Tools", items: ["Figma", "Zeplin", "Cursor", "Kiro (AWS)", "Codex"] },
];

// Ways to reach you.
export const contact = {
  email: "rahul.alam9873@gmail.com",
  phone: "+91-9873364404",
  linkedin: "https://www.linkedin.com/in/rahulalam",
};

// One company in your experience. "performance" and "impact" are optional:
// they only show when filled in.
export interface Company {
  id: string;
  company: string;
  role: string;
  period: string;
  shortPeriod: string;
  // The role shown on the home page Experience card, when it should differ from
  // the full official role shown on the company page. Optional.
  cardRole?: string;
  // The kind of business, shown as a small pill on the right of the company name.
  industry: string;
  // A short note shown under the project laptop, e.g. that the recordings use
  // dummy data. Optional.
  demoNote?: string;
  logo: string;
  summary: string;
  // A link to the company, shown beside the role. The label is the link's text.
  link: { url: string; label: string };
  // The full list of what you did here, shown in the "Key contributions" popup. Optional.
  // Put ** around words to show them in bold, e.g. "**Result**, then the rest".
  // Start a point with a short label like "Impact | the rest of the point" to show
  // the label above it in the popup. The popup shows the points in this order.
  details?: string[];
  // All the tech and tools used here, shown in the last card of the "Key contributions" popup. Optional.
  // One line per group. Join small groups under one name, e.g. "Design & AI tools".
  tech?: { group: string; items: string[] }[];
  // Up to three headline numbers shown beside the summary. Optional.
  // A stat with a target scrolls to that section of the page when clicked:
  // "projects" for Featured Projects, "performance" for Page Speed.
  stats?: { value: string; label: string; target?: "projects" | "performance" }[];
  projects: Project[];
  architecture: { name: string; detail: string }[];
  // The page speed proof. "before" and "after" are Lighthouse screenshots and
  // "video" is a recording, all files in /public, e.g. "/projects/snapdeal/lighthouse-after.png".
  // The Page Speed card. afterLabel and gallery work like a project's
  // imageLabel and gallery: a caption for "after", and more pictures after it.
  performance?: { score: number; label: string; points: string[]; before?: string; after?: string; afterLabel?: string; gallery?: { src: string; label?: string; fullPage?: boolean }[]; video?: string };
  // What changed for users and the business, grouped by platform. Shown under the build steps. Optional.
  // Impact groups. status shows as a small green dot and word beside the name,
  // e.g. "Live" for a product that is still running and in use.
  impact?: { group: string; status?: string; points: string[] }[];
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
  // A still picture shown behind the play button until the recording is played.
  poster?: string;
  // The picture box's shape when the recording isn't 16:9, e.g. "3456 / 1812"
  // (its width / height), so it fills the box with no empty band.
  mediaRatio?: string;
  // A small label on the main picture, e.g. "Home page".
  imageLabel?: string;
  // The main picture is a full page capture, shown scrollable inside the box.
  imageFullPage?: boolean;
  // More pictures, shown after the main one, each with an optional label.
  // fullPage marks a full page capture, shown scrollable.
  gallery?: { src: string; label?: string; fullPage?: boolean }[];
  // Live websites for the project, each shown as a button that opens the site
  // in a new tab, e.g. { label: "Visit site", url: "https://www.eazydiner.com" }.
  links?: { label: string; url: string }[];
  // The story shown in the Case Study panel. The button only shows when this is set.
  // "problems" is an optional list of what was wrong for the users.
  caseStudy?: { challenge: string; problems?: string[]; challenges?: string[]; role: string; decisions: string[]; result: string };
}

// The search and link preview details for one page: its title, a short
// description, and its own address (so Google treats it as the main copy).
export function pageMeta(title: string, path: string, description: string) {
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    // The share picture is app/opengraph-image.png.
    openGraph: { type: "website" as const, siteName: profile.name, url, title: `${title} | ${profile.name}`, description, images: "/opengraph-image.png" },
  };
}
