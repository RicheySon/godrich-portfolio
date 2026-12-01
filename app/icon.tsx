import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#173F2B",
          color: "#F0C25A",
          fontSize: 13,
          fontWeight: 500,
          letterSpacing: "-0.02em",
        }}
      >
        GM
      </div>
    ),
    { ...size },
  );
}
