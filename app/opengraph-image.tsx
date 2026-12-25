import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Market Stack: we build websites that generate leads";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#fafafa",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 50% 120%, #4a63f5 0%, #1c2560 32%, #09090b 62%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
          {siteConfig.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 98,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            maxWidth: 980,
          }}
        >
          We build websites that generate leads.
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#d4d4d8" }}>
          For local service businesses. One build, $2,000.
        </div>
      </div>
    ),
    size,
  );
}
