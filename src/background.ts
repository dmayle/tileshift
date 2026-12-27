import { attach, detachTab, duplicateTabs } from "./actions";
import { checkCommandShortcuts, Direction } from "./helpers";

/** All of the commands supported by this extension */
enum Commands {
  DETACH = "detach-tab",
  DUPLICATE = "duplicate-tab",
  ATTACH_LEFT = "attach-left",
  ATTACH_RIGHT = "attach-right",
  ATTACH_UP = "attach-up",
  ATTACH_DOWN = "attach-down",
}

/** At install time, we make sure that our shortcuts are added properly */
chrome.runtime.onInstalled.addListener(({ reason }) => {
  // At install time, check to see if shortcuts have a conflict
  if (reason === chrome.runtime.OnInstalledReason.INSTALL) {
    checkCommandShortcuts();
  }
});

/**
 * Simple command dispatch via a switch statement.
 */
chrome.commands.onCommand.addListener((command: string, tab?: chrome.tabs.Tab) => {
  // The window the shortcut was pressed in, when Chrome tells us
  const windowId = tab?.windowId;
  switch (command) {
    case Commands.DETACH:
      detachTab(windowId);
      break;
    case Commands.DUPLICATE:
      duplicateTabs(windowId);
      break;
    case Commands.ATTACH_LEFT:
      attach(Direction.LEFT, windowId);
      break;
    case Commands.ATTACH_RIGHT:
      attach(Direction.RIGHT, windowId);
      break;
    case Commands.ATTACH_UP:
      attach(Direction.UP, windowId);
      break;
    case Commands.ATTACH_DOWN:
      attach(Direction.DOWN, windowId);
      break;
    default:
      console.log("Unsupported command: ", command);
      break;
  }
});
