import type { Metadata } from "next";
import TestPage from "@components/TestPage";
// A private test page. It isn't in the menu or the sitemap, and search engines
// are asked not to list it. The page itself is in TestPage (it needs clicks,
// so it can't be a server file).
export default function PracticePage() {
  return <TestPage />;
}
export const metadata: Metadata = {
  title: "Test page",
  robots: { index: false, follow: false },
};
