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

  // The new colours spread out in a circle from the middle of this button
  // until they cover the whole page. Clicks while it plays are ignored.
  // Visitors who turned motion off, and browsers that can't do it, get the
  // switch at once.
  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    // Drop the hover highlight once clicked; it comes back after the mouse
    // leaves and returns (see .themeSwitch in portfolio.module.css).
    event.currentTarget.dataset.clicked = "true";
    if (root.dataset.switching) return;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    const apply = () => {
      root.setAttribute("data-theme", next);
      localStorage.setItem(themeKey, next);
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    // The middle of the button, and how far the circle must grow to reach
    // the furthest corner of the screen.
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const size = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.dataset.switching = "true";
    // Lock the button until the circle has finished, so clicks and key presses
    // during the animation do nothing.
    const button = event.currentTarget;
    button.disabled = true;
    const change = document.startViewTransition(apply);
    // The circle has a thin soft rim (see globals.css), so it grows a bit
    // past the corners to make sure the whole screen ends up fully covered.
    const width = (size * 2) / 0.92;
    change.ready.then(() => {
      root.animate(
        {
          maskSize: ["1px 1px", `${width}px ${width}px`],
          maskPosition: [`${x}px ${y}px`, `${x - width / 2}px ${y - width / 2}px`],
        },
        { duration: 480, easing: "ease-in-out", fill: "forwards", pseudoElement: "::view-transition-new(root)" },
      );
    });
    change.finished.finally(() => {
      delete root.dataset.switching;
      button.disabled = false;
    });
  }

  // The mouse left the switch, so its hover highlight can show again next
  // time. While the circle plays, the browser covers the page and reports
  // a leave even though the mouse hasn't moved, so that one is skipped.
  function showHover(event: React.MouseEvent<HTMLButtonElement>) {
    if (!document.documentElement.dataset.switching) delete event.currentTarget.dataset.clicked;
  }
  return (
    // A sliding switch: the sun sits on the left and the moon on the right,
    // and a round knob slides behind whichever one is on (see .themeSwitch).
    <button type="button" className={styles.themeSwitch} onClick={toggle} onMouseLeave={showHover} aria-label="Switch between light and dark theme" title="Switch theme">
      <span className={`${styles.themeKnob} theme-knob`} aria-hidden />
      <SunIcon className={styles.knobSun} />
      <MoonIcon className={styles.knobMoon} />
    </button>
  );
}
