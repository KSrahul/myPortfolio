import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
// The shared styles load first, so a component's own styles can adjust them
// (e.g. the smaller Download Resume button in the top bar).
import "./globals.css";
import Script from "next/script";
import Navbar from "@components/Navbar";
import { profile, themeKey, clarityId, siteUrl } from "@constant";

// Every page shares the top bar and the footer.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The small script sets the theme (the saved choice, or the device's
    // light / dark setting) before the page shows, so there's never a flash
    // of the wrong colours. It changes <html>
    // before React loads, which is why React is told not to warn about it.
    // data-scroll-behavior="smooth" lets Next.js turn smooth scrolling off while
    // moving to another page, so a new page always opens at the top at once.
    <html lang="en" className={manrope.variable} data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Quietly downloads the resume once the page is idle, so the resume
            popup opens it right away instead of waiting for the download. */}
        <link rel="prefetch" href={profile.resumeUrl} />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        {/* <footer className="footer text-muted">© {profile.name}. All rights reserved.</footer> */}
        {/* Microsoft Clarity (visitor heatmaps and recordings). It loads after
            the page is ready, so it doesn't slow it down, and only on the live
            site, so your own visits while developing aren't counted. */}
        {process.env.NODE_ENV === "production" && (
          <Script id="ms-clarity" strategy="afterInteractive">{clarityScript}</Script>
        )}
      </body>
    </html>
  );
}

// Runs before the page shows. It tells the browser not to put the visitor back
// where they were after a refresh, as the company content loads a moment
// later and the page would land slightly off; a refresh opens at the top
// (links like #projects still go to their section). Then it picks the theme:
// the one the visitor chose with the switch, if any; otherwise dark if their
// device is set to dark mode, and light if not (light is set on <html> above).
// The try/catch covers browsers that block saved data.
const themeScript = `(function(){if("scrollRestoration" in history)history.scrollRestoration="manual";try{var t=localStorage.getItem(${JSON.stringify(themeKey)})||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

// Microsoft Clarity's tracking code, as given in the Clarity dashboard. It
// does nothing on your own machine (localhost), even in a production build.
// It also skips your own visits: open the site once with ?notrack=1 and this
// browser is remembered and never tracked; ?notrack=0 turns tracking back on.
const clarityScript = `try{var n=new URLSearchParams(location.search).get("notrack");if(n==="1")localStorage.setItem("notrack","1");if(n==="0")localStorage.removeItem("notrack")}catch(e){}var skip=false;try{skip=localStorage.getItem("notrack")==="1"}catch(e){}if(!skip&&!/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname))(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(clarityId)});`;
const manrope = Manrope({
  variable: "--font-main",
  subsets: ["latin"],
});

// The page title and description for search results, plus the card with your
// photo that shows when the site's link is shared on LinkedIn, WhatsApp, Slack
// and so on.
const description = `${profile.name}, ${profile.role} with ${profile.years.toLowerCase()} of experience in ${profile.location}. ${profile.stack}.`;
// On phones, the browser's top bar takes the page's background colour, light
// or dark to match the device setting, so it blends into the site.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#070815" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} | ${profile.role}`, template: `%s | ${profile.name}` },
  description,
  // The words people search for, and who wrote the site.
  keywords: [profile.name, profile.role, "Frontend Engineer Gurgaon", "React Developer", "Next.js Developer", "TypeScript", "Headless Architecture", "Frontend Portfolio"],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  // Lets Google show the large share picture and full text snippets in results.
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  alternates: { canonical: siteUrl },
  openGraph: { type: "profile", siteName: profile.name, url: siteUrl, locale: "en_IN", title: `${profile.name} | ${profile.role}`, description },
  // The large share picture is app/opengraph-image.png.
  twitter: { card: "summary_large_image", title: `${profile.name} | ${profile.role}`, description },
};
