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
  // Text on a color, as the app and the components show it. A pair that fails
  // today in either theme is not listed; Button's and Badge's are #195. The
  // Extended Forecast's bands are held by test-utils/banded-days.test.ts.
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
    {
      foreground: "color.broadcast.text",
      background: "color.broadcast.map-land",
    },
    {
      foreground: "color.broadcast.text",
      background: "color.broadcast.map-water",
    },
    {
      foreground: "color.broadcast.title",
      background: "color.broadcast.map-land",
      largeText: true,
    },
    {
      foreground: "color.broadcast.title",
      background: "color.broadcast.map-water",
    },
  ],
})
