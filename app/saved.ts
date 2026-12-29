/** Leads every name the app saves under in the browser's storage. */
const PREFIX = "vapor-weather-9000"
/** What led them before the rename (#218), so nobody loses what they saved. */
const OLD_PREFIX = "weather-star"

/**
 * What an earlier visit saved as `name`, or null. A value still under the old
 * prefix is moved to the new one, or left there if the browser refuses the
 * write. Throws where the browser blocks storage, as storage itself does.
 */
export function readSaved(
  storage: Storage | undefined,
  name: string,
): string | null {
  const saved = storage?.getItem(`${PREFIX}:${name}`) ?? null
  if (saved !== null || !storage) return saved
  const oldKey = `${OLD_PREFIX}:${name}`
  const old = storage.getItem(oldKey)
  if (old === null) return null
  try {
    storage.setItem(`${PREFIX}:${name}`, old)
    storage.removeItem(oldKey)
  } catch {
    // Full or read-only: the old copy stays, and the next visit tries again.
  }
  return old
}

/** Saves `value` as `name` for the next visit; throws if the browser refuses. */
export function writeSaved(
  storage: Storage | undefined,
  name: string,
  value: string,
) {
  storage?.setItem(`${PREFIX}:${name}`, value)
}
