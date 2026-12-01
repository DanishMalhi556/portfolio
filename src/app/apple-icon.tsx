import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon from the "DM" monogram (the SVG favicon covers browsers).
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0e0e0e",
        color: "#fbfaf5",
        fontSize: 92,
        fontWeight: 800,
        letterSpacing: "-0.06em",
      }}
    >
      DM
    </div>,
    size,
  );
}
