// @vitest-environment node

import { expect, test } from "vitest"

import { read } from "./repo-file"

/**
 * Holds every lockfile entry to the npm registry (#207). npm 12 refuses a
 * dependency fetched from git unless the project allows it, so one that comes
 * back breaks `npm ci`; this names it.
 */
const lock = JSON.parse(read("package-lock.json"))
const packages = lock.packages as Record<string, { resolved?: string }>

test("no lockfile entry resolves from git (#207)", () => {
  const fromGit = Object.entries(packages)
    .filter(([, pkg]) => /^git[+:]/.test(pkg.resolved ?? ""))
    .map(([path, pkg]) => `${path} ${pkg.resolved}`)
  expect(fromGit).toEqual([])
})
