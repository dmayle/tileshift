# TileShift

A small browser extension that moves tabs between windows by direction, for
people who use a tiling window manager (sway, Hyprland, i3 and the like).

In a tiling setup your browser windows sit side by side, but the browser itself
only knows how to drag a tab with the mouse. TileShift adds keyboard
shortcuts that send the selected tabs to the window on the left, right, above,
or below, and one that pops them out into a window of their own.

## Shortcuts

| Action | Default shortcut | macOS |
|---|---|---|
| Move selected tabs to the window on the left | `Ctrl+Shift+H` | `⌃⇧H` |
| Move selected tabs to the window below | `Ctrl+Shift+J` | `⌃⇧J` |
| Move selected tabs to the window above | `Ctrl+Shift+K` | `⌃⇧K` |
| Move selected tabs to the window on the right | `Ctrl+Shift+L` | `⌃⇧L` |
| Detach selected tabs into a new window | *(none, set your own)* | |

Change any of them, or assign the detach shortcut, at
`chrome://extensions/shortcuts`.

Details worth knowing:

- All highlighted tabs move together (select several with `Ctrl`/`Shift`+click).
- Moved tabs go to the end of the target window, stay selected, and the target
  window takes focus, so you can keep pushing the same tabs onward.
- If there is no window in that direction, nothing happens.
- Windows that are stacked on the same edge are cycled through, so repeating
  one shortcut walks through all of them.

## Privacy

TileShift collects nothing and makes no network requests. See
[PRIVACY.md](PRIVACY.md).

## Building from source

Requires Node.js. On Nix, `nix develop` provides everything.

```sh
npm ci
npm test          # unit tests
npm run build     # production build into dist/
npm start         # rebuild on change, for development
```

To try it, open `chrome://extensions`, turn on **Developer mode**, choose
**Load unpacked**, and select the `dist` directory.

`npm run package` runs the tests, makes a clean build, and writes
`tileshift-<version>.zip`, ready to upload to the Chrome Web Store. The
submission steps are in [docs/web-store-release.md](docs/web-store-release.md).

## License

[GPL-3.0](LICENSE). Copyright Douglas Mayle.

Google Chrome is a trademark of Google LLC. This project is not affiliated with
or endorsed by Google.
