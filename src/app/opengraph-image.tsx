import { ImageResponse } from "next/og";
import { person } from "@/content/site";

export const alt = `${person.name}: ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Deterministic "scan field": noise on the right, ordered grid behind the beam.
function field() {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const s = 24;
  const beam = 820;
  let dots = "";
  for (let y = 12; y < 630; y += s) {
    for (let x = 12; x < 1200; x += s) {
      const d = Math.hypot(x - 900, (y - 300) * 1.3) / 640;
      const mask = Math.max(0, 1 - d) ** 2;
      if (mask < 0.03) continue;
      const ordered = x < beam;
      const jx = ordered ? 0 : (rand() - 0.5) * 20;
      const jy = ordered ? 0 : (rand() - 0.5) * 20;
      const near = Math.abs(x - beam) < 60;
      const a = ((ordered ? 0.45 : 0.1 + rand() * 0.4) + (near ? 0.4 : 0)) * mask;
      const fill = ordered || near ? "#c4f24a" : "#e9ecea";
      dots += `<rect x="${(x + jx).toFixed(1)}" y="${(y + jy).toFixed(1)}" width="2.4" height="2.4" fill="${fill}" fill-opacity="${a.toFixed(2)}"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${dots}<rect x="${beam}" y="0" width="1.5" height="630" fill="#c4f24a" fill-opacity="0.5"/></svg>`;
}

export default function Image() {
  const svg = `data:image/svg+xml;base64,${Buffer.from(field()).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0d0c", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svg} width={1200} height={630} alt="" style={{ position: "absolute", inset: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 72, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#8c948f", fontSize: 24, letterSpacing: 1 }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#c4f24a" }} />
            SOFTWARE ENGINEER · AI/ML ENGINEER · PUNE
          </div>
          <div style={{ display: "flex", color: "#e9ecea", fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 1, marginTop: 24 }}>
            Kshitij Tungar<span style={{ color: "#c4f24a" }}>.</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
