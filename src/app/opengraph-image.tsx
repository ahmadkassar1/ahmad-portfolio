import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { nameShape, TILE } from "@/lib/tiles";

export const alt = "Ahmad Kassar, full stack engineer. The name is set in 204 square tiles.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const pitch = 31;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#1bb8b2", color: "#0b1726", position: "relative" }}>
        {nameShape.cells.map(([x, y]) => (
          <div key={`${x}-${y}`} style={{ position: "absolute", left: 58 + x * pitch, top: 52 + y * pitch, width: pitch * TILE, height: pitch * TILE, background: "#0b1726" }} />
        ))}
        <div style={{ position: "absolute", left: 58, bottom: 48, display: "flex", fontSize: 44, fontWeight: 600 }}>
          {`Full stack engineer in ${site.location}`}
        </div>
      </div>
    ),
    { ...size },
  );
}
