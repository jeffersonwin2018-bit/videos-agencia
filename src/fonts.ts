import { continueRender, delayRender, staticFile } from "remotion";

export const FONT_DISPLAY = "'Archivo Black', Impact, sans-serif";
export const FONT_MONO = "'JetBrains Mono', ui-monospace, monospace";

if (typeof document !== "undefined") {
  const handle = delayRender("Cargando fuentes");
  Promise.all([
    new FontFace(
      "Archivo Black",
      `url(${staticFile("fonts/archivo-black.woff2")})`,
    ).load(),
    new FontFace(
      "JetBrains Mono",
      `url(${staticFile("fonts/jetbrains-mono-700.woff2")})`,
      { weight: "700" },
    ).load(),
  ])
    .then((faces) => {
      faces.forEach((f) => document.fonts.add(f));
      continueRender(handle);
    })
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
}
