# Chrome Web Store submission guide

Everything the Developer Dashboard asks for, with text ready to paste. The
repo side (build, package, privacy policy, screenshot) is done; what remains is
filling in the dashboard at <https://chrome.google.com/webstore/devconsole>.

Google's references: [prepare](https://developer.chrome.com/docs/webstore/prepare),
[privacy tab](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy),
[listing tab](https://developer.chrome.com/docs/webstore/cws-dashboard-listing),
[images](https://developer.chrome.com/docs/webstore/images),
[branding](https://developer.chrome.com/docs/webstore/branding).

## 1. Build the package

```sh
nix develop -c npm run package    # or just `npm run package` if zip is installed
```

This runs the tests, makes a clean production build, and writes
`tileshift-<version>.zip` with `manifest.json` at the archive root. Every
upload needs a higher `version` in `src/manifest.json` than the last one.

Before uploading, load `dist/` with **Load unpacked** at `chrome://extensions`
and check the four move shortcuts, the options page, and the detach and
duplicate commands.

## 2. Package tab

Upload `tileshift-<version>.zip` as a new package for the existing item
(ID `mmchabhfnngbcnilcljehbjagdfeaahg`), not as a new item.

The 0.9.0 submission was rejected for requesting `system.display` (unused) and
`tabs` (not needed for the methods used). Both are gone. The manifest now
requests only `storage`, which it uses to save one setting.

## 3. Privacy practices tab

Every field here has to be filled in before the item can be submitted. The
item name on the listing also changes from Chrome Shift to TileShift; it is
read from the manifest in the new package.

**Single purpose**

> TileShift has one purpose: moving the selected tabs between browser
> windows with keyboard shortcuts. A shortcut sends the tabs to the nearest
> window on the left, right, above, or below, or picks them up to drop into
> the next window the user focuses; other shortcuts detach them into a new
> window or duplicate them. It is meant for tiling window managers, where windows sit
> side by side and dragging tabs with the mouse is awkward.

**Permission justification: `storage`**

> TileShift has one setting: how its move shortcuts behave (automatic, move
> by direction, or pick up). The storage permission is used only to save that
> choice locally with chrome.storage.local so it persists between browser
> sessions. No other data is stored and nothing is transmitted.

**Are you using remote code?** No. All code is in the package.

**Data usage**

- "What user data do you plan to collect": tick nothing.
- Tick all three certifications (no selling data to third parties, no use
  unrelated to the single purpose, no use for creditworthiness or lending).

**Privacy policy URL**

    https://github.com/dmayle/tileshift/blob/main/PRIVACY.md

The link works once `PRIVACY.md` is pushed to `main`.

## 4. Store listing tab

**Description**

> TileShift moves tabs between browser windows from the keyboard. It is
> built for tiling window managers such as sway, Hyprland and i3, where your
> browser windows sit side by side and dragging a tab with the mouse breaks
> your flow.
>
> SHORTCUTS
> • Alt+Shift+H: move the selected tabs to the window on the left
> • Alt+Shift+J: move them to the window below
> • Alt+Shift+K: move them to the window above
> • Alt+Shift+L: move them to the window on the right
> • Detach the selected tabs into a new window
> • Duplicate the selected tabs
>
> The last two have no default key. All shortcuts can be set or changed at
> chrome://extensions/shortcuts.
>
> ON WAYLAND
> A browser running natively on Wayland (the usual case on sway and
> Hyprland) is not told where its windows are on screen, so TileShift cannot
> tell left from right. There, any move shortcut picks the tabs up instead:
> press it, then move focus to another browser window with your window
> manager's own keys, and the tabs drop into the window you land on. Your
> window manager picks the direction, so it is always right. You can also
> choose either mode yourself in the extension's options.
>
> HOW IT BEHAVES
> • Every highlighted tab moves together, so you can select several and send
>   them at once.
> • Moved tabs stay selected, so you can keep pushing the same tabs onward.
> • If there is no window in that direction, nothing happens.
>
> PRIVACY
> TileShift collects no data, makes no network requests, and does not read
> the pages you visit. Its only permission is storage, used to remember one
> setting on your computer.
>
> OPEN SOURCE
> Free software under the GPL v3. Source, setup notes and issue tracker:
> https://github.com/dmayle/tileshift

**Category**: Tools (listed under Productivity). **Language**: English.

**Store icon**: `images/icon-128.png` (drawn in `docs/store/icon.html`).

**Screenshot**: `docs/store/screenshot-1280x800.png` (1280×800, generated
from `docs/store/screenshot.html`). At least one is required.

**Homepage URL**: `https://github.com/dmayle/tileshift`
**Support URL**: `https://github.com/dmayle/tileshift/issues`

Promo tiles and video are optional and not prepared.

## 5. Distribution tab

Free, Public, all regions.

## 6. Test instructions tab

> No login is needed. Open two browser windows side by side, each with a
> couple of tabs. Focus a tab in the left window and press Alt+Shift+L: the
> tab moves to the right window. Alt+Shift+H moves it back. With the windows
> stacked vertically, Alt+Shift+J and Alt+Shift+K move the tab down and up.
>
> If the browser is running natively on Wayland it cannot see window
> positions, and the same shortcuts pick the tab up instead: press
> Alt+Shift+L, then click or switch to the other browser window within three
> seconds, and the tab drops into it.
>
> The mode can be forced either way in the extension's options page. The
> "detach" and "duplicate" commands have no default key;
> assign them at chrome://extensions/shortcuts to test them. If a default
> shortcut is already taken by another extension, it can be reassigned on the
> same page.

## 7. Account

The account page needs a publisher name and a verified contact email, and the
Google account needs 2-Step Verification turned on before anything can be
published.
