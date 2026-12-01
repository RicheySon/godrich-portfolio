import { ImageResponse } from "next/og";

export const alt = "Godrich Armah, backend, web and blockchain developer in Accra";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const stripes = ["#D29A22", "#20160F", "#1F5A3D", "#A9442B", "#F3E7D3", "#D29A22", "#20160F", "#1F5A3D"];
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F5EEE2",
          color: "#20160F",
          padding: "80px 72px 56px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", position: "absolute", top: 0, left: 0, width: 1200, height: 12 }}>
          {stripes.map((c, i) => (
            <div key={i} style={{ display: "flex", flex: i % 2 === 0 ? 3 : 1, background: c, height: 12 }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                width: 88,
                height: 110,
                borderRadius: "999px 999px 18px 18px",
                background: "#173F2B",
                color: "#F0C25A",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 36,
                fontWeight: 400,
                letterSpacing: "-0.02em",
              }}
            >
              GM
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginLeft: 20 }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 22,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#1F5A3D",
                  fontWeight: 600,
                }}
              >
                Accra, Ghana
              </div>
              <div style={{ display: "flex", fontSize: 20, color: "#6E6052", marginTop: 6 }}>
                Royale Alaka · RicheySon
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              lineHeight: 1,
              marginTop: 36,
              letterSpacing: "-0.03em",
              fontWeight: 400,
            }}
          >
            Godrich <span style={{ color: "#A9442B", marginLeft: 16 }}>Armah</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, lineHeight: 1.35, maxWidth: 920, color: "#20160F" }}>
          Backend, web and blockchain developer in Accra. Co-founder of OPAL. DevRel and event host.
        </div>
      </div>
    ),
    { ...size },
  );
}
