<p align="center">
  <img src="images/icon-128.png" width="128" height="128" alt="TileShift logo">
</p>

<h1 align="center">TileShift</h1>

<p align="center">
  Move browser tabs between windows from the keyboard.<br>
  Made for tiling window managers like sway, Hyprland and i3.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0-blue" alt="License: GPL-3.0"></a>
  <img src="https://img.shields.io/badge/manifest-v3-blue" alt="Manifest V3">
  <img src="https://img.shields.io/badge/permissions-storage%20only-brightgreen" alt="Permissions: storage only">
</p>

![TileShift's two modes: move by direction on X11 and XWayland, and pick up then move focus on native Wayland](docs/store/screenshot-1280x800.png)

In a tiling setup your browser windows sit side by side, but the browser only
knows how to drag a tab with the mouse. TileShift adds keyboard shortcuts that
send the selected tabs to a neighbouring window, pop them out into a window of
their own, or duplicate them.

## Install

**Chrome Web Store:** <https://chromewebstore.google.com/detail/mmchabhfnngbcnilcljehbjagdfeaahg>
(the listing goes live once Google's review passes).

**From source:** see [Building from source](#building-from-source), then load
the `dist` directory as an unpacked extension.

TileShift works in Chrome and other Chromium-based browsers that support
Manifest V3 extensions.

## Shortcuts

| Action | Default shortcut | macOS |
|---|---|---|
| Move selected tabs to the window on the left | `Alt+Shift+H` | `⌃⇧H` |
| Move selected tabs to the window below | `Alt+Shift+J` | `⌃⇧J` |
| Move selected tabs to the window above | `Alt+Shift+K` | `⌃⇧K` |
| Move selected tabs to the window on the right | `Alt+Shift+L` | `⌃⇧L` |
| Detach selected tabs into a new window | *none, set your own* | |
| Duplicate selected tabs | *none, set your own* | |

Change any shortcut, or assign the ones that have no default, at
`chrome://extensions/shortcuts`. Chrome allows an extension to suggest at most
four default shortcuts, which is why detach and duplicate come unassigned. If another
extension already holds one of the defaults, Chrome leaves it unassigned and
you can set it on the same page.

## Two ways to move tabs

The four move shortcuts work in one of two ways. By default TileShift chooses
for you, depending on whether the browser knows where its windows are on
screen. You can also fix the mode yourself in [Settings](#settings).

### On Wayland: pick up, then move focus

A browser running as a native Wayland application is not told where the
compositor put its windows; it sees every window at position 0,0. This is the
usual case on sway, Hyprland and other Wayland compositors. TileShift cannot
tell left from right there, so it lets your window manager do it:

1. Press any of the four move shortcuts; in this mode they all do the same
   thing. TileShift picks up the selected tabs.
2. Move focus to another browser window the way you always do, with your
   window manager's own keys.
3. The tabs drop into the window you land on.

Your window manager chooses the window, so the direction is always right and
the tabs stay on your workspace. If three seconds pass, or the window you land
on is not a browser window, nothing moves. You only need one tab shortcut for
this; the direction comes from your focus key.

### On X11, XWayland, Windows and macOS: move by direction

Where the browser does know its window positions, the four move shortcuts
send the tabs straight to the nearest window in that direction and ask for it
to be focused. If there is no window that way, nothing happens. When windows
share an edge (tabbed or stacked layouts), repeating one shortcut walks
through all of them.

Tiling window managers often ignore focus requests from applications. If the
tabs move but your keyboard stays in the old window, allow focus on
activation: `focus_on_window_activation focus` in i3 and sway, or
`misc:focus_on_activate = true` in Hyprland. That setting applies to every
application, not only the browser.

To use this mode on a Wayland desktop, start the browser with
`--ozone-platform=x11` so it runs through XWayland.

## How it behaves

- **Several tabs at once.** Every highlighted tab is included. Select more
  than one with `Ctrl`+click or `Shift`+click on the tab strip.
- **Tabs stay selected.** Moved tabs go to the end of the target window and
  stay selected, so you can keep pushing the same tabs onward.
- **Picking up works anywhere.** Set the mode to pick up and it works on
  every platform, which is handy for carrying tabs to a window on another
  workspace or monitor.
- **Duplicates open beside the original**, in the same order as the tabs you
  selected.

## Settings

Open TileShift's options from `chrome://extensions` (**Details**, then
**Extension options**) to choose how the four move shortcuts work:

| Mode | What the move shortcuts do |
|---|---|
| **Automatic** (default) | Move by direction when the browser knows its window positions; pick up when it does not |
| **Move by direction** | Always send tabs to the nearest window in that direction |
| **Pick up, then move focus** | Always pick tabs up; any of the four shortcuts does it |

## Privacy

TileShift collects nothing and makes no network requests. Its only permission
is `storage`, used to remember the mode you choose in Settings, on your own
computer. It never reads the addresses, titles, or contents of your tabs. The
full policy is in [PRIVACY.md](PRIVACY.md).

## Building from source

Requires Node.js. On Nix, `nix develop` provides everything.

```sh
git clone https://github.com/dmayle/tileshift.git
cd tileshift
npm ci
npm run build     # production build into dist/
```

Then open `chrome://extensions`, turn on **Developer mode**, choose
**Load unpacked**, and select the `dist` directory.

Other commands:

```sh
npm test          # unit tests for the window-picking logic
npm start         # rebuild on change, for development
npm run package   # test, clean build, and write tileshift-<version>.zip
```

The Web Store submission steps are in
[docs/web-store-release.md](docs/web-store-release.md).

## Contributing

Bug reports and pull requests are welcome at
<https://github.com/dmayle/tileshift/issues>. For a window-picking bug, the
most useful report includes the position and size of each browser window
involved; the cases in `tests/helpers.test.ts` show the format.

## License

[GPL-3.0](LICENSE). Copyright Douglas Mayle.

Google Chrome is a trademark of Google LLC. This project is not affiliated with
or endorsed by Google.
