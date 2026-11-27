import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

// Social preview card (LinkedIn, Slack, X...). Generated once at build time.
export const alt = `${profile.name}, ${profile.role}: portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const assets = join(process.cwd(), "src/assets");
const [display, body, avatar] = await Promise.all([
  readFile(join(assets, "og-fonts/BricolageGrotesque-ExtraBold.ttf")),
  readFile(join(assets, "og-fonts/DMSans-Medium.ttf")),
  readFile(join(assets, "og-avatar.png")),
]);
const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

// same palette and tilted lettering as the hero
const LETTERS = [
  { ch: "N", color: "#f0553f", rotate: -6, lift: 4 },
  { ch: "I", color: "#f6c344", rotate: 5, lift: -6 },
  { ch: "S", color: "#e8669b", rotate: -3, lift: 2 },
  { ch: "H", color: "#7d9a3f", rotate: 6, lift: -3 },
  { ch: "T", color: "#5b8def", rotate: -5, lift: 5 },
  { ch: "H", color: "#9d97ea", rotate: 4, lift: -4 },
  { ch: "A", color: "#f6c344", rotate: -4, lift: 3 },
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#2f2b66",
          padding: 28,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            borderRadius: 36,
            background: "#1b1729",
            position: "relative",
            overflow: "hidden",
            padding: "56px 64px",
          }}
        >
          <div style={{ display: "flex", fontFamily: "DM Sans", fontSize: 30, color: "#f4e9e0", opacity: 0.8 }}>
            {profile.role}
          </div>

          <div style={{ display: "flex", marginTop: 18, fontFamily: "Bricolage", fontSize: 150, lineHeight: 1 }}>
            {LETTERS.map((l, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  color: l.color,
                  transform: `translateY(${l.lift}px) rotate(${l.rotate}deg)`,
                  textShadow: "5px 7px 0 rgba(0,0,0,0.35)",
                }}
              >
                {l.ch}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 26,
              maxWidth: 440,
              fontFamily: "DM Sans",
              fontSize: 28,
              lineHeight: 1.35,
              color: "#f4e9e0",
            }}
          >
            Full-stack apps, API integrations and workflow automation, shipped to production.
          </div>

          {/* avatar at her desk, bottom right; the desk runs to the card edge */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 34,
              background: "#e3907c",
              display: "flex",
            }}
          />
          <img
            src={avatarSrc}
            alt=""
            width={600}
            height={338}
            style={{ position: "absolute", right: 10, bottom: 0 }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: display, weight: 800, style: "normal" },
        { name: "DM Sans", data: body, weight: 500, style: "normal" },
      ],
    },
  );
}
