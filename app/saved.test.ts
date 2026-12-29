import { beforeEach, expect, test, vi } from "vitest"

import { readSaved, writeSaved } from "./saved"
import { DEFAULT_SETTINGS, savedSettings } from "./settings"
import { savedPlace } from "./weather/location"

const portland = {
  name: "Portland, Oregon",
  latitude: 45.52,
  longitude: -122.68,
}

beforeEach(() => localStorage.clear())

test("a visitor's settings and place from before the rename load, and move to the new names (#218)", () => {
  const settings = { units: "metric", clock: "24", crt: "off" }
  localStorage.setItem("weather-star:settings", JSON.stringify(settings))
  localStorage.setItem("weather-star:place", JSON.stringify(portland))
  expect(savedSettings(localStorage)).toEqual(settings)
  expect(savedPlace(localStorage)).toEqual(portland)
  expect(Object.keys(localStorage).sort()).toEqual([
    "vapor-weather-9000:place",
    "vapor-weather-9000:settings",
  ])
  // The visit after, which finds them where they went.
  expect(savedSettings(localStorage)).toEqual(settings)
  expect(savedPlace(localStorage)).toEqual(portland)
})

test("a value under the new name wins over one left under the old (#218)", () => {
  localStorage.setItem("weather-star:settings", "old")
  localStorage.setItem("vapor-weather-9000:settings", "new")
  expect(readSaved(localStorage, "settings")).toBe("new")
})

test("saving anew clears what is left under the old name (#218)", () => {
  localStorage.setItem("weather-star:place", "old")
  writeSaved(localStorage, "place", "new")
  expect({ ...localStorage }).toEqual({ "vapor-weather-9000:place": "new" })
})

test("junk under an old name reads as none, as junk under a new one does (#218)", () => {
  localStorage.setItem("weather-star:settings", "{not json")
  localStorage.setItem("weather-star:place", "{not json")
  expect(savedSettings(localStorage)).toEqual(DEFAULT_SETTINGS)
  expect(savedPlace(localStorage)).toBeNull()
})

test("where the browser refuses the write, the old copy loads and stays (#218)", () => {
  const removeItem = vi.fn()
  const full = {
    getItem: (key: string) => (key === "weather-star:place" ? "old" : null),
    setItem: () => {
      throw new Error("full")
    },
    removeItem,
  } as unknown as Storage
  expect(readSaved(full, "place")).toBe("old")
  expect(removeItem).not.toHaveBeenCalled()
})

test("nothing saved, or no storage, reads as none (#218)", () => {
  expect(readSaved(localStorage, "place")).toBeNull()
  expect(readSaved(undefined, "place")).toBeNull()
  expect(localStorage).toHaveLength(0)
})
