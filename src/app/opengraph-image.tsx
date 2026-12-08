import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile, siteUrl } from "@constant";

// The picture shown when a link to any page is shared on LinkedIn, WhatsApp,
// Slack, X and so on: your photo, name, role and stack on the site's dark
// background. Made once when the site is built.
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", profile.photo));
  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", width: "100%", height: "100%", padding: "0 80px", gap: 64, color: "#fff", background: "radial-gradient(circle at 15% 20%, #3b2a8a, transparent 55%), radial-gradient(circle at 90% 90%, #5b2a6b, transparent 50%), #070815" }}>
        <img src={`data:image/jpeg;base64,${photo.toString("base64")}`} width={300} height={300} style={{ borderRadius: "50%", border: "6px solid #7c4dff" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#a78bfa", marginTop: 8 }}>{`${profile.role} · ${profile.years}`}</div>
          <div style={{ fontSize: 30, color: "#c9cbe8", marginTop: 24 }}>{profile.stack}</div>
          <div style={{ fontSize: 26, color: "#8f92b8", marginTop: 40 }}>{siteUrl.replace("https://www.", "")}</div>
        </div>
      </div>
    ),
    size,
  );
}

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
