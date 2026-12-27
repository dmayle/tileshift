import { Direction, getNextWindowId } from "./helpers";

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

/**
 * Get all of the selected tabs from the currently focused window, and attach
 * them to the next window over in the direction specified. If no window is
 * found in the specified direction, then no change is made.
 * @param {Direction} direction - The direction to look for the next window
 * @param {number} [windowId] - The window the command was triggered in
 */
export function attach(direction: Direction, windowId?: number) {
  Promise.all([getSourceWindow(windowId), chrome.windows.getAll({})]
  ).then(([focusedWindow, allWindows]) => {
    let nextWindowId = getNextWindowId(focusedWindow, allWindows, direction);
    if (nextWindowId == focusedWindow.id) {
      console.log("No windows found in direction:", direction);
      return;
    }

    // Collect focused tabs from the current window
    let focusedTabs: number[] = [];
    for (let tab of focusedWindow.tabs || []) {
      if (!tab.highlighted || tab.id === undefined) {
        continue;
      }
      focusedTabs.push(tab.id);
    }

    // Move the tabs to the end of the next Window
    chrome.tabs.move(focusedTabs, { "windowId": nextWindowId, "index": -1 });

    // Setting a tab as active resets the selection, so we only set the first moved tab as active
    let isFirst = true;
    for (let tabId of focusedTabs) {
      // Make sure it's highlighted and active in the new window
      chrome.tabs.update(tabId, { "highlighted": true, "active": isFirst });
      isFirst = false;
    }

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
