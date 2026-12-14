"use client";
// The night sky behind the home page in dark mode (see "Night sky" in
// globals.css): twinkling stars, a faint Milky Way, two shooting stars and a
// satellite. Each shooting star and each pass of the satellite starts from a
// new random spot.
export default function Sky() {
  return (
    <div className="night-sky" aria-hidden>
      {/* A second group of bright stars, twinkling on its own timing. */}
      <b />
      <span onAnimationStart={moveStar} onAnimationIteration={moveStar} />
      <span onAnimationStart={moveStar} onAnimationIteration={moveStar} />
      {/* A satellite: a tiny dot that is always slowly crossing the sky. */}
      <i onAnimationStart={moveSatellite} onAnimationIteration={moveSatellite} />
    </div>
  );
}
// Picks a new random starting spot, in the top part of the screen and away
// from the left edge, so the streak has room to fly down to the left.
function moveStar(event: React.AnimationEvent<HTMLSpanElement>) {
  const star = event.currentTarget.style;
  star.setProperty("--star-top", `${Math.round(Math.random() * 60)}%`);
  star.setProperty("--star-left", `${Math.round(30 + Math.random() * 65)}%`);
}
// Before each pass, picks a new random height anywhere on the screen, and how
// much the satellite rises or sinks on the way across.
function moveSatellite(event: React.AnimationEvent<HTMLElement>) {
  const satellite = event.currentTarget.style;
  satellite.setProperty("--sat-top", `${Math.round(5 + Math.random() * 80)}%`);
  satellite.setProperty("--sat-rise", `${Math.round(Math.random() * 30 - 15)}vh`);
}
