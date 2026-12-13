"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { pages } from "@constant";

// The menu link to show in purple. On the home page it follows the part you've
// scrolled to (Skills, About or Contact), and is "Home" above them. On any
// other page it's that page's address.
export default function useActiveLink() {
  const pathname = usePathname();
  const [part, setPart] = useState(pages.home);

  useEffect(() => {
    if (pathname !== pages.home) return;
    function update() {
      // At the very bottom the last part counts as reached, even if it's too
      // short to reach the top of the screen.
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const reached = parts.filter((href) => {
        const top = document.getElementById(href.slice(2))?.getBoundingClientRect().top ?? Infinity;
        return top <= 140;
      });
      setPart(atBottom ? parts[parts.length - 1] : (reached.at(-1) ?? pages.home));
    }
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [pathname]);

  return pathname === pages.home ? part : pathname;
}

// The parts of the home page that have their own menu link, top to bottom.
const parts = [pages.skills, pages.about, pages.contact];
