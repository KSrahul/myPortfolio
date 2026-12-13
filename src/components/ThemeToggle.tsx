"use client";

import { useLayoutEffect } from "react";
import { themeKey } from "@constant";
import { SunIcon, MoonIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// The light / dark switch in the top bar. Until it's used, the site follows
// the device's light / dark setting. The choice is saved in the browser, so
// the site opens in the same theme next time. The page itself picks the
// saved theme before it shows (see the small script in layout.tsx), so there's
// no flash of the wrong colours. It shows the sun in light mode and the
// moon in dark mode.
export default function ThemeToggle() {
  // While developing, React redraws the page once and wipes the theme the
  // script set, so put it back. This does nothing on the live site.
  useLayoutEffect(() => {
    const theme = localStorage.getItem(themeKey) ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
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
    // A sliding switch: the sun sits on the left and the moon on the right,
    // and a round knob slides behind whichever one is on (see .themeSwitch).
    <button type="button" className={styles.themeSwitch} onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme">
      <span className={`${styles.themeKnob} theme-knob`} aria-hidden />
      <SunIcon className={styles.knobSun} />
      <MoonIcon className={styles.knobMoon} />
    </button>
  );
}
