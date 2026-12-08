"use client";

import { useLayoutEffect } from "react";
import { themeKey } from "@constant";
import { SunIcon, MoonIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// The light / dark switch in the top bar. The choice is saved in the browser,
// so the site opens in the same theme next time. The page itself picks the
// saved theme before it shows (see the small script in layout.tsx), so there's
// no flash of the wrong colours. Both icons are always there, and the styles
// show the sun in dark mode and the moon in light mode.
export default function ThemeToggle() {
  // While developing, React redraws the page once and wipes the theme the
  // script set, so put it back. This does nothing on the live site.
  useLayoutEffect(() => {
    const saved = localStorage.getItem(themeKey);
    if (saved) document.documentElement.setAttribute("data-theme", saved);
  }, []);

  // A sun rises (light) or a moon drops in (dark) while the page fades to the
  // new colour (see "sunUp" and "moonDown" in globals.css). The theme changes
  // while the page is covered, then it all fades away. Clicks while it plays
  // are ignored. Visitors who turned motion off get the switch at once.
  function toggle() {
    const root = document.documentElement;
    if (root.dataset.sweep) return;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    const apply = () => {
      root.setAttribute("data-theme", next);
      localStorage.setItem(themeKey, next);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    root.dataset.sweep = next;
    setTimeout(apply, 330);
    setTimeout(() => delete root.dataset.sweep, 650);
  }

  return (
    <button type="button" className={styles.themeToggle} onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme">
      <SunIcon className={styles.sunIcon} />
      <MoonIcon className={styles.moonIcon} />
    </button>
  );
}
