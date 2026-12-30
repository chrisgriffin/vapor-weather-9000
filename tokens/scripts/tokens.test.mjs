// What tokens.config.mjs asks of the build, on this repo's own tokens. How a
// token file is read, checked and written is @chrisgriffinio/token-forge's, and
// tested there.
import assert from "node:assert/strict"
import { test } from "node:test"

import { buildCss, buildManifest } from "@chrisgriffinio/token-forge"

const cwd = new URL("../../", import.meta.url)
const css = await buildCss({ cwd })
const manifest = await buildManifest({ cwd })
const semantics = manifest.filter(({ tier }) => tier === "semantic")

test("every semantic token ships as a --vw-* property, and no primitive does", () => {
  assert.ok(semantics.length > 100)
  for (const { id, tier, name } of manifest)
    assert.equal(
      name,
      tier === "semantic" ? `--vw-${id.replaceAll(".", "-")}` : null,
      id,
    )
  assert.doesNotMatch(css, /var\(/)
})

test("both themes are present and differ", () => {
  const dark = css.split('[data-theme="dark"]')[1]
  assert.ok(dark, 'a [data-theme="dark"] block')
  assert.match(css, /--vw-color-bg-default: rgb\(100% 100% 100%\)/)
  assert.match(dark, /--vw-color-bg-default: rgb\(5% 5% 5%\)/)
})

test("sizes ship in px, font sizes included, for a screen the app scales itself (#228)", () => {
  const value = id => semantics.find(token => token.id === id).value
  assert.equal(value("font-size.md"), "16px")
  assert.equal(value("inset.md"), "16px")
  assert.equal(value("radius.md"), "8px")
  assert.doesNotMatch(css, /\drem/)
})

test("the unused broadcast panel-light token is gone (#179)", () => {
  assert.doesNotMatch(css, /--vw-color-broadcast-panel-light:/)
})

test("a spacing or radius primitive is named by its size in px (#194)", () => {
  const sized = manifest.filter(
    ({ id, tier }) =>
      tier === "primitive" && /^(spacing|radius)\.\d+$/.test(id),
  )
  assert.ok(sized.length > 15)
  for (const { id, value } of sized)
    assert.equal(Number.parseFloat(value), Number(id.split(".")[1]), id)
})

test("a broadcast color has one value, every other semantic color one per theme (#194)", () => {
  const colors = semantics.filter(({ type }) => type === "color")
  const fixed = colors.filter(({ id }) => id.startsWith("color.broadcast."))
  assert.ok(fixed.length > 50)
  assert.ok(colors.length > fixed.length)
  for (const { id, themes } of colors)
    assert.deepEqual(
      Object.keys(themes ?? {}),
      id.startsWith("color.broadcast.") ? [] : ["light", "dark"],
      id,
    )
})
