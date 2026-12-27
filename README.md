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
  <img src="https://img.shields.io/badge/permissions-none-brightgreen" alt="Permissions: none">
</p>

![A tab moving from one browser window to the window on its right](docs/store/screenshot-1280x800.png)

In a tiling setup your browser windows sit side by side, but the browser only
knows how to drag a tab with the mouse. TileShift adds keyboard shortcuts that
send the selected tabs to the window on the left, right, above, or below, pop
them out into a window of their own, or duplicate them.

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

Change any shortcut, or assign the two that have no default, at
`chrome://extensions/shortcuts`. Chrome allows an extension to suggest at most
four default shortcuts, which is why detach and duplicate come unassigned. If
another extension already holds one of the defaults, Chrome leaves it
unassigned and you can set it on the same page.

## How it behaves

- **Several tabs at once.** Every highlighted tab is included. Select more
  than one with `Ctrl`+click or `Shift`+click on the tab strip.
- **Tabs stay selected.** Moved tabs go to the end of the target window and
  stay selected, and that window takes focus, so you can keep pushing the same
  tabs onward.
- **Windows are chosen by position.** TileShift compares where your browser
  windows are on screen and picks the nearest one in the direction you asked
  for. If there is none, nothing happens.
- **Stacked windows cycle.** When windows share an edge (tabbed or stacked
  layouts), repeating one shortcut walks through all of them.
- **Duplicates open beside the original**, in the same order as the tabs you
  selected.

## Privacy

TileShift requests no permissions, collects nothing, and makes no network
requests. It never reads the addresses, titles, or contents of your tabs. The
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
