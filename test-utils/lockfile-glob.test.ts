// @vitest-environment node

import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { expect, test } from "vitest"

/**
 * Holds the lockfile to a patched glob (#30, #230). Every glob from 9.2.0 up to
 * 15.0.13 is under an advisory, and `@figma/code-connect` and Storybook 10's
 * docgen plugin still ask for `^14`, so Dependabot cannot patch it and its
 * security-update run fails. The `overrides` entry in `package.json` lifts
 * every copy to 15.0.14 or later; dropping it brings 14.x back and fails here.
 */
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const PATCHED = [15, 0, 14]

const lock = JSON.parse(readFileSync(join(ROOT, "package-lock.json"), "utf8"))
const globs = Object.entries(
  lock.packages as Record<string, { version: string }>,
).filter(([path]) => path.endsWith("node_modules/glob"))

const atLeast = (version: string, floor: number[]) => {
  const parts = version.split(/[.-]/).slice(0, 3).map(Number)
  const i = parts.findIndex((n, k) => n !== floor[k])
  return i < 0 || parts[i] > floor[i]
}

test(`every glob in the lockfile is at least ${PATCHED.join(".")} (#30, #230)`, () => {
  expect(globs.length).toBeGreaterThan(0)
  const vulnerable = globs
    .filter(([, pkg]) => !atLeast(pkg.version, PATCHED))
    .map(([path, pkg]) => `${path}@${pkg.version}`)
  expect(vulnerable).toEqual([])
})
