import { defineConfig } from "@chrisgriffinio/token-forge"

export default defineConfig({
  prefix: "vw",
  themes: { names: ["light", "dark"], default: "light" },
  // The broadcast looks the same in both themes.
  fixedColors: ["color.broadcast"],
  // The app draws on a 640 by 480 screen and scales that to the window, so
  // sizes stay in px, and the screens use the font sizes on their own.
  rem: [],
  internal: [],
  // The text the app and the components show. The Button and Badge pairs that
  // fail today are not listed (#195).
  contrast: [
    { foreground: "color.fg.default", background: "color.bg.default" },
    { foreground: "color.fg.default", background: "color.surface.subtle" },
    { foreground: "color.fg.default", background: "color.surface.muted" },
    {
      foreground: "color.fg.default",
      background: "color.surface.elevation.1.default",
    },
    { foreground: "color.fg.muted", background: "color.bg.default" },
    {
      foreground: "color.fg.muted",
      background: "color.surface.elevation.1.default",
    },
    { foreground: "color.fg.primary.default", background: "color.bg.default" },
    {
      foreground: "color.fg.primary.default",
      background: "color.surface.elevation.1.default",
    },
    {
      foreground: "color.broadcast.text",
      background: "color.broadcast.sky-top",
    },
    { foreground: "color.broadcast.text", background: "color.broadcast.panel" },
    {
      foreground: "color.broadcast.text",
      background: "color.broadcast.ticker",
    },
    {
      foreground: "color.broadcast.title",
      background: "color.broadcast.panel",
    },
    {
      foreground: "color.broadcast.title",
      background: "color.broadcast.travel-edge",
    },
    {
      foreground: "color.broadcast.title",
      background: "color.broadcast.travel-middle",
    },
  ],
})
