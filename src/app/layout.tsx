import type { Metadata } from "next";
import { Manrope } from "next/font/google";
// The shared styles load first, so a component's own styles can adjust them
// (e.g. the smaller Download Resume button in the top bar).
import "./globals.css";
import Script from "next/script";
import Navbar from "@components/Navbar";
import { profile, themeKey, clarityId } from "@constant";
import styles from "@components/portfolio.module.css";

// Every page shares the top bar and the footer.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The page opens in light mode. The small script sets the saved theme
    // before the page shows, so a visitor who picked dark never sees a flash
    // of the light colours. It changes <html>
    // before React loads, which is why React is told not to warn about it.
    // data-scroll-behavior="smooth" lets Next.js turn smooth scrolling off while
    // moving to another page, so a new page always opens at the top at once.
    <html lang="en" className={manrope.variable} data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {/* Soft colour glows drifting slowly behind every page (see .aurora). */}
        <div className={styles.aurora} aria-hidden><span /></div>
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
// (links like #projects still go to their section). Then it reads the saved
// theme and puts it on <html>. Light is the default (set on <html> above), so
// this only changes it for someone who picked dark with the switch. The
// try/catch covers browsers that block saved data.
const themeScript = `(function(){if("scrollRestoration" in history)history.scrollRestoration="manual";try{var t=localStorage.getItem(${JSON.stringify(themeKey)});if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

// Microsoft Clarity's tracking code, as given in the Clarity dashboard.
const clarityScript = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(clarityId)});`;
const manrope = Manrope({
  variable: "--font-main",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: `${profile.name} | ${profile.role}`, template: `%s | ${profile.name}` },
  description: `${profile.name}, ${profile.role} with ${profile.years} of experience. ${profile.stack}.`,
};
