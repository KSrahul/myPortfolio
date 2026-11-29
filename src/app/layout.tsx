import type { Metadata } from "next";
import { Manrope } from "next/font/google";
// The shared styles load first, so a component's own styles can adjust them
// (e.g. the smaller Download Resume button in the top bar).
import "./globals.css";
import Navbar from "@components/Navbar";
import { profile, themeKey } from "@constant";

// Every page shares the top bar and the footer.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The small script sets the saved theme before the page shows, so a visitor
    // who picked light never sees a flash of the dark colours. It changes <html>
    // before React loads, which is why React is told not to warn about it.
    // data-scroll-behavior="smooth" lets Next.js turn smooth scrolling off while
    // moving to another page, so a new page always opens at the top at once.
    <html lang="en" className={manrope.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        {/* <footer className="footer text-muted">© {profile.name}. All rights reserved.</footer> */}
      </body>
    </html>
  );
}

// Reads the saved theme and puts it on <html>. Dark needs nothing, as it's the
// default. The try/catch covers browsers that block saved data.
const themeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(themeKey)});if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

const manrope = Manrope({
  variable: "--font-main",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: `${profile.name} | ${profile.role}`, template: `%s | ${profile.name}` },
  description: `${profile.name}, ${profile.role} with ${profile.years} of experience. ${profile.stack}.`,
};
