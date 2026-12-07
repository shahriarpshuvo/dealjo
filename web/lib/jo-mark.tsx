import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const cookie = readFile(join(process.cwd(), "assets/fonts/Cookie-Regular.ttf"));

export async function joMark(size: number, { square = false }: { square?: boolean } = {}) {
  const fontSize = Math.round(size * 0.83);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1ED760",
        borderRadius: square ? 0 : "50%",
      }}
    >
      <div
        style={{
          display: "flex",
          fontFamily: "Cookie",
          fontSize,
          lineHeight: 1,
          color: "#121212",
          WebkitTextStroke: `${Math.max(1, size * 0.026)}px #121212`,
          transform: "rotate(-6deg)",
          marginTop: Math.round(size * -0.04),
        }}
      >
        Jo
      </div>
    </div>,
    {
      width: size,
      height: size,
      fonts: [{ name: "Cookie", data: await cookie, style: "normal", weight: 400 }],
    },
  );
}
