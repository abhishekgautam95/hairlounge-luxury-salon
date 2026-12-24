import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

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
          padding: "72px 84px",
          background:
            "linear-gradient(135deg, #070A10 0%, #0E1421 52%, #161F31 100%)",
          color: "#F8F5EF",
          border: "2px solid rgba(230, 196, 138, 0.35)",
          position: "relative",
        }}
      >
        {/* Top Monogram */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1.5px solid rgba(230, 196, 138, 0.65)",
              background: "rgba(230, 196, 138, 0.12)",
              fontSize: "28px",
              fontWeight: 600,
              color: "#F3DFBA",
            }}
          >
            HL
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: "28px",
                letterSpacing: "0.28em",
                fontWeight: 600,
                color: "#F8F5EF",
              }}
            >
              HAIRLOUNGE
            </div>
            <div
              style={{
                fontSize: "13px",
                letterSpacing: "0.34em",
                color: "#E6C48A",
                marginTop: "6px",
              }}
            >
              THE LUXURY SALON
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "880px" }}>
          <div
            style={{
              fontSize: "16px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#E6C48A",
              marginBottom: "18px",
            }}
          >
            Atelier of Hair, Color &amp; Aesthetics
          </div>
          <div
            style={{
              fontSize: "74px",
              lineHeight: 1.04,
              fontWeight: 500,
              color: "#F8F5EF",
            }}
          >
            Where Artistry Meets
          </div>
          <div
            style={{
              fontSize: "74px",
              lineHeight: 1.04,
              fontStyle: "italic",
              color: "#E6C48A",
            }}
          >
            Your Dimension.
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(230, 196, 138, 0.28)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#B6C0D2",
            letterSpacing: "0.08em",
          }}
        >
          <div>4.9 Rating (3,400+ Client Reviews)</div>
          <div style={{ color: "#F3DFBA" }}>718 Madison Avenue • New York</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
