// @vitest-environment node

import { spawnSync } from "node:child_process"

import { expect, test } from "vitest"

import { read, root } from "./repo-file"

const NAME = "VaporWeather 9000"

test("the browser tab names the app (#92)", () => {
  // The name leads the tab; #100 adds what the page is after it.
  expect(read("index.html")).toMatch(
    new RegExp(`<title>${NAME}( — [^<]+)?</title>`),
  )
})

test("the README, CLAUDE.md and docs call the app by its name (#92)", () => {
  expect(read("README.md")).toMatch(new RegExp(`^# ${NAME}\\n`))
  expect(read("CLAUDE.md")).toMatch(
    new RegExp(`^# Claude Instructions — ${NAME}\\n`),
  )
  for (const doc of ["docs/architecture.md", "docs/releasing.md"])
    expect(read(doc)).toContain(NAME)
})

const REPO = "vapor-weather-9000"

test("the package, its links and the workflow stub carry the repo's name (#218)", () => {
  const { name, repository } = JSON.parse(read("package.json"))
  expect(name).toBe(REPO)
  expect(repository.url).toBe(`git+https://github.com/chrisgriffin/${REPO}.git`)
  const lock = JSON.parse(read("package-lock.json"))
  expect([lock.name, lock.packages[""].name]).toEqual([REPO, REPO])
  expect(read(".github/workflows/claude-mention.yml")).toMatch(
    new RegExp(`^ +target: ${REPO}$`, "m"),
  )
})

test("nothing tracked brings back the old repo name or token prefix (#218)", () => {
  // Built here, so this file is not one of its own findings.
  const old = [["weather", "star"].join("-"), ["--", "ws-"].join("")]
  const kept = [
    "CHANGELOG.md", // past releases, as they shipped
    "app/saved.ts", // reads what a visitor saved under the old name
    "app/saved.test.ts",
    "specs", // working papers, dropped before a PR
  ]
  // `git grep` exits 1 when it finds nothing.
  const { status, stdout } = spawnSync(
    "git",
    [
      "grep",
      "-n",
      "-I",
      "-i",
      ...old.flatMap(term => ["-e", term]),
      "--",
      ...kept.map(path => `:!${path}`),
    ],
    { cwd: root, encoding: "utf8" },
  )
  expect(stdout).toBe("")
  expect(status).toBe(1)
})
