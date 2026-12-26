import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Himanshu Shimpi | Platform / Cloud Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/images/headshot.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 80, background: "#0a0a0a" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ width: 80, height: 6, background: "#34d399", marginBottom: 32 }} />
          <div style={{ fontSize: 70, color: "#fafafa" }}>Himanshu Shimpi</div>
          <div style={{ fontSize: 34, color: "#34d399", marginTop: 16 }}>Platform / Cloud Engineer</div>
          <div style={{ fontSize: 28, color: "#a1a1aa", marginTop: 24 }}>Cloud platforms and AI infrastructure on GCP and AWS</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} alt="" width={360} height={450} style={{ borderRadius: 24, border: "2px solid #34d399" }} />
      </div>
    ),
    size,
  );
}
