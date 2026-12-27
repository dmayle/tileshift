import { Direction, getNextWindowId } from "./helpers";
import { getMode } from "./settings";

/**
 * Gets the window a command should act on, with its tabs. Chrome tells us
 * which window the shortcut was pressed in, and we prefer that: the browser's
 * own idea of the "last focused" window can be stale when the window manager
 * declines a focus request we made after an earlier move (as Wayland
 * compositors may). We only fall back to the last focused window when Chrome
 * gives us no window.
 * @param {number} [windowId] - The window the command was triggered in
 */
function getSourceWindow(windowId?: number): Promise<chrome.windows.Window> {
  if (windowId === undefined) {
    return chrome.windows.getLastFocused({ "populate": true });
  }
  return chrome.windows.get(windowId, { "populate": true });
}

/** Collects the ids of the highlighted tabs in a window */
function getHighlightedTabIds(sourceWindow: chrome.windows.Window): number[] {
  let tabIds: number[] = [];
  for (let tab of sourceWindow.tabs || []) {
    if (!tab.highlighted || tab.id === undefined) {
      continue;
    }
    tabIds.push(tab.id);
  }
  return tabIds;
}

/**
 * Moves tabs to the end of another window and keeps them selected there.
 * @param {number[]} tabIds - The tabs to move
 * @param {number} targetWindowId - The window to move them to
 */
function moveTabsToWindow(tabIds: number[], targetWindowId: number) {
  chrome.tabs.move(tabIds, { "windowId": targetWindowId, "index": -1 });

  // Setting a tab as active resets the selection, so we only set the first moved tab as active
  let isFirst = true;
  for (let tabId of tabIds) {
    // Make sure it's highlighted and active in the new window
    chrome.tabs.update(tabId, { "highlighted": true, "active": isFirst });
    isFirst = false;
  }
}

/**
 * True when the browser cannot tell us where its windows are. A browser
 * running as a native Wayland client is not told where the compositor placed
 * its windows, and reports every one of them at the origin.
 */
function positionsUnknown(allWindows: chrome.windows.Window[]): boolean {
  return allWindows.length > 1 && allWindows.every(w => w.left === 0 && w.top === 0);
}

/** How long picked up tabs wait for another window to take focus */
const CARRY_TIMEOUT_MS = 3000;

/** Cancels the carry in progress, if there is one */
let cancelCarry: (() => void) | null = null;

/**
 * Picks up the selected tabs and drops them into the next browser window that
 * takes focus. This lets the window manager decide which window is "to the
 * right": it moves focus, by its own shortcut or one bound to do both steps,
 * and the tabs follow. If no other browser window takes focus in time, the
 * tabs stay where they are.
 * @param {chrome.windows.Window} sourceWindow - The window to take tabs from
 */
function carryTabs(sourceWindow: chrome.windows.Window) {
  let tabIds = getHighlightedTabIds(sourceWindow);
  if (tabIds.length == 0) {
    return;
  }
  if (cancelCarry !== null) {
    cancelCarry();
  }

  let onFocusChanged = (focusedWindowId: number) => {
    if (focusedWindowId === chrome.windows.WINDOW_ID_NONE || focusedWindowId === sourceWindow.id) {
      return;
    }
    if (cancelCarry !== null) {
      cancelCarry();
    }
    moveTabsToWindow(tabIds, focusedWindowId);
  };
  let timeout = setTimeout(() => {
    if (cancelCarry !== null) {
      cancelCarry();
    }
  }, CARRY_TIMEOUT_MS);
  cancelCarry = () => {
    clearTimeout(timeout);
    chrome.windows.onFocusChanged.removeListener(onFocusChanged);
    cancelCarry = null;
  };
  // Only normal browser windows can take tabs
  chrome.windows.onFocusChanged.addListener(onFocusChanged, { "windowTypes": ["normal"] });
}

/**
 * Get all of the selected tabs from the currently focused window, and attach
 * them to the next window over in the direction specified. If no window is
 * found in the specified direction, then no change is made.
 *
 * In pick-up mode the tabs are picked up instead, and follow the focus to
 * whichever browser window the window manager focuses next. Automatic mode
 * does that only when the browser does not know where its windows are, since
 * we cannot pick a window by direction then.
 * @param {Direction} direction - The direction to look for the next window
 * @param {number} [windowId] - The window the command was triggered in
 */
export function attach(direction: Direction, windowId?: number) {
  Promise.all([getSourceWindow(windowId), chrome.windows.getAll({ "windowTypes": ["normal"] }), getMode()]
  ).then(([focusedWindow, allWindows, mode]) => {
    if (mode === "pickup" || (mode === "auto" && positionsUnknown(allWindows))) {
      carryTabs(focusedWindow);
      return;
    }

    let nextWindowId = getNextWindowId(focusedWindow, allWindows, direction);
    if (nextWindowId == focusedWindow.id) {
      console.log("No windows found in direction:", direction);
      return;
    }

    moveTabsToWindow(getHighlightedTabIds(focusedWindow), nextWindowId);

    // Move the focus to the new window
    chrome.windows.update(nextWindowId, { "focused": true });
  }).catch(error => {
    console.log("Unable to query windows:", error);
  });
}
/**
 * Detaches all selected tabs from the currently focused window, moves them
 * into a new window and ensures that all of the tabs are still selected
 */
export function detachTab(windowId?: number) {
  // Detach the first highlighted tab into a window, then move any other
  // highlighted tabs into same window
  getSourceWindow(windowId).then((focusedWindow) => {
    // Collect focused tabs from the current window
    let focusedTabs: number[] = [];
    for (let tab of focusedWindow.tabs || []) {
      if (!tab.highlighted || tab.id === undefined) {
        continue;
      }
      focusedTabs.push(tab.id);
    }

    if (focusedTabs.length == 0) {
      return;
    }

    // To support detaching multiple tabs, we create a window using the first
    // tab highlighted, then move any extra tabs into that window
    let firstTabId = focusedTabs.shift();
    chrome.windows.create({ "tabId": firstTabId, "focused": true }
    ).then((newWindow) => {
      chrome.tabs.update(firstTabId!, { "highlighted": true, "active": true });

      if (focusedTabs.length == 0) {
        return;
      }

      chrome.tabs.move(focusedTabs, { "windowId": newWindow.id, "index": -1 });
      for (let tabId of focusedTabs) {
        chrome.tabs.update(tabId, { "highlighted": true });
      }
    }).catch(error => {
      console.log("Unable to create new window:", error);
    });
  }).catch(error => {
    console.log("Unable to query windows:", error);
  });
}

/**
 * Duplicates all selected tabs in the currently focused window. Each copy
 * opens next to its original. Tabs are duplicated one at a time so the copies
 * keep the same order as the originals.
 */
export function duplicateTabs(windowId?: number) {
  getSourceWindow(windowId).then((focusedWindow) => {
    let chain: Promise<unknown> = Promise.resolve();
    for (let tab of focusedWindow.tabs || []) {
      if (!tab.highlighted || tab.id === undefined) {
        continue;
      }
      let tabId = tab.id;
      chain = chain.then(() => chrome.tabs.duplicate(tabId));
    }
    return chain;
  }).catch(error => {
    console.log("Unable to duplicate tabs:", error);
  });
}
