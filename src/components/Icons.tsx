// Small line icons used on buttons, links and lists. They take the text colour.

// On a button hover the arrow bounces down toward the tray. Once clicked (see
// ResumeLink), it drops in and a tick draws itself in its place (globals.css).
export function DownloadIcon() {
  return (
    <svg className="icon-download" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="icon-main" d="M12 4v10m0 0l-4-4m4 4l4-4" />
        <path className="icon-tick" d="M6.5 10.5l4 4L18 6" />
        <path d="M5 19h14" />
      </g>
    </svg>
  );
}

// On a button hover, the arrow slides out to the right while a second one
// slides in from the left (see globals.css).
export function ArrowIcon() {
  return (
    <svg className="icon-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="icon-main" d="M5 12h14m0 0l-5-5m5 5l-5 5" />
        <path className="icon-next" d="M5 12h14m0 0l-5-5m5 5l-5 5" />
      </g>
    </svg>
  );
}

// The arrow on "View Projects". On hover it spins away and a softly smiling
// face spins in, then gives a little happy wiggle (see globals.css).
export function HappyIcon() {
  return (
    <svg className="icon-happy" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="icon-main" d="M5 12h14m0 0l-5-5m5 5l-5 5" />
        <g className="icon-face">
          <circle cx="12" cy="12" r="9.5" />
          <circle cx="9" cy="10" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="15" cy="10" r="0.9" fill="currentColor" stroke="none" />
          {/* A soft, friendly smile. */}
          <path d="M8.5 14q3.5 3 7 0" />
        </g>
      </g>
    </svg>
  );
}

// The arrow on "Explore My Work". On hover it slides away and a rocket lifts
// off in its place, with a flickering flame (see .btn-launch in globals.css).
// The rocket shape comes from the Lucide icon set (ISC licence).
export function LaunchIcon() {
  return (
    <svg className="icon-launch" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="icon-main" d="M5 12h14m0 0l-5-5m5 5l-5 5" />
        <g className="icon-rocket">
          <path className="icon-flame" d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.350 22.350 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </g>
      </g>
    </svg>
  );
}

// Three lines, for the menu button on phones.
export function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// A purple tick in a circle, for feature and highlight lists.
export function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className="text-accent">
      <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.2" />
      <path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// A red cross in a circle, for lists of problems.
export function CrossIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="#ef4444" opacity="0.2" />
      <path d="M9 9l6 6M15 9l-6 6" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// An amber warning triangle, for lists of challenges.
export function WarningIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 3.5l9 16H3l9-16z" fill="#f59e0b" opacity="0.2" />
      <path d="M12 9v5M12 17h.01" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// The play sign on the recording.
export function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 5.5v13l10-6.5-10-6.5z" fill="currentColor" />
    </svg>
  );
}
// A page with a folded corner and lines of text, for "Case Study". On hover
// the lines write themselves out again (see globals.css).
export function DocIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 3v5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="icon-line" d="M9 13h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path className="icon-line" d="M9 17h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// Three lines with dots, for a list such as "Key contributions". On hover the
// rows slide in one after another (see globals.css).
export function ListIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      {[6, 12, 18].map((y) => (
        <g key={y} className="icon-row">
          <path d={`M9 ${y}h11`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="4.5" cy={y} r="1.5" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

// A paper plane, for "Get in Touch" and "Email Me". On hover it flies off to
// the top right while a new one glides in from the bottom left (see
// globals.css). The shape comes from the Lucide icon set (ISC licence).
export function SendIcon() {
  return (
    <svg className="icon-send" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      {["icon-main", "icon-next"].map((part) => (
        <g key={part} className={part} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
          <path d="m21.854 2.147-10.94 10.939" />
        </g>
      ))}
    </svg>
  );
}

export function ExpandIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
// The contact icons each do their own thing when their row is hovered (see
// globals.css): the envelope opens, the phone rings,
// and the LinkedIn badge flips round like a coin.
export function MailIcon() {
  return (
    <svg className="icon-mail" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <g className="mail-closed">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M4 8l8 6 8-6" />
        </g>
        {/* The open envelope, from the Lucide icon set (ISC licence). */}
        <g className="mail-open">
          <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" />
          <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
        </g>
      </g>
    </svg>
  );
}
export function PhoneIcon() {
  return (
    <svg className="icon-phone" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="phone-body" d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2 2A15 15 0 014.5 5.5a2 2 0 012-2z" />
        <path className="phone-wave" d="M14.5 6a4 4 0 0 1 3.5 3.5" />
        <path className="phone-wave" d="M14.5 2.5a7.5 7.5 0 0 1 7 7" />
      </g>
    </svg>
  );
}
export function LinkedInIcon() {
  return (
    <svg className="icon-linkedin" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M5.2 8.5h3v10h-3v-10zM6.7 3.8a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM10.4 8.5h2.9v1.4c.5-.9 1.6-1.6 3.1-1.6 3 0 3.6 2 3.6 4.6v5.6h-3v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6v5.1h-3v-10z" />
    </svg>
  );
}

// The sun and moon on the theme switch.
export function SunIcon({ className }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function MoonIcon({ className }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

// The animated pictures on the right of the home page headings (see
// "Section heading pictures" in globals.css).
// A laptop whose screen keeps typing three lines of code, with a blinking
// cursor. Shown beside "My Professional Journey".
export function LaptopAnimIcon() {
  return (
    <svg className="anim-laptop" width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="10" y="12" width="44" height="30" rx="3" />
        <path d="M4 47h56a2 2 0 01-2 3H6a2 2 0 01-2-3z" />
        <path className="code-line" d="M17 21h14" />
        <path className="code-line" d="M21 27h18" />
        <path className="code-line" d="M21 33h12" />
        <path className="code-cursor" d="M37 30v6" />
      </g>
    </svg>
  );
}

// "</>": the brackets keep moving apart and back, and the slash turns a
// little. Shown beside "My Skills".
export function CodeAnimIcon() {
  return (
    <svg className="anim-code" width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path className="code-left" d="M22 20L10 32l12 12" />
        <path className="code-slash" d="M36 16l-8 32" />
        <path className="code-right" d="M42 20l12 12-12 12" />
      </g>
    </svg>
  );
}

// A person with a speech bubble whose three dots keep bouncing, as if
// they're talking. Shown beside "About Me".
export function TalkAnimIcon() {
  return (
    <svg className="anim-talk" width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="22" cy="26" r="8" />
        <path d="M8 54c0-9 6-14 14-14s14 5 14 14" />
        <path d="M36 8h20a4 4 0 014 4v10a4 4 0 01-4 4h-9l-6 5v-5h-5a4 4 0 01-4-4V12a4 4 0 014-4z" />
      </g>
      <g fill="currentColor">
        <circle className="talk-dot" cx="40" cy="17" r="2" />
        <circle className="talk-dot" cx="46" cy="17" r="2" />
        <circle className="talk-dot" cx="52" cy="17" r="2" />
      </g>
    </svg>
  );
}

