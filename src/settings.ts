/**
 * How the four move shortcuts behave.
 * - auto: move by direction when the browser knows where its windows are,
 *   otherwise pick up
 * - direction: always send tabs to the nearest window in that direction
 * - pickup: always pick tabs up and drop them in the next window focused
 */
export type Mode = "auto" | "direction" | "pickup";

export const DEFAULT_MODE: Mode = "auto";

const MODES: Mode[] = ["auto", "direction", "pickup"];

/** Reads the saved mode, falling back to the default */
export function getMode(): Promise<Mode> {
  return chrome.storage.local.get("mode").then(({ mode }) => {
    return MODES.indexOf(mode) >= 0 ? mode as Mode : DEFAULT_MODE;
  }).catch(() => DEFAULT_MODE);
}

/** Saves the mode */
export function setMode(mode: Mode): Promise<void> {
  return chrome.storage.local.set({ "mode": mode });
}
