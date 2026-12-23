# Chrome Web Store release checklist — Chrome Shift

Audited against Google's own documentation (all URLs are from
developer.chrome.com, checked at the time of writing). Each requirement lists its
current status for this project, the evidence, and the source.

Legend:

- ✅ met
- ⚠️ partial / needs attention
- ❌ not met
- 👤 **You only** — requires actions on the Chrome Developer Dashboard, a Google
  account, or design work that isn't in this repo.

## 1. Manifest

Source: <https://developer.chrome.com/docs/webstore/prepare#review-your-manifest>

| Requirement | Status | Evidence |
|---|---|---|
| `manifest_version: 3` | ✅ | `src/manifest.json:2` |
| `name` present | ✅ | `src/manifest.json:3` — `"Chrome Shift"` |
| `version` present; each upload must be higher than the previous | ✅ / ⚠️ | `src/manifest.json:5` — `"0.9.0"`. Fine for the first upload; bump for every subsequent upload. |
| `description` present and ≤ 132 characters | ✅ | `src/manifest.json:6` — 61 characters |
| `icons` array | ❌ | No `icons` key in `src/manifest.json` and no image files anywhere in the repo. Technically optional in the manifest, but the store listing **requires** a 128×128 icon image and an item missing an icon is rejected (see §3 and §5). |
| Manifest is valid JSON without comments (CWS rejects manifests it cannot parse) | ✅ | `npm run build` parses and packages it successfully (`dist/manifest.json`). |

Note: `"author"` at `src/manifest.json:4` is not a manifest key Chrome recognizes;
it is ignored. Harmless, but the displayed developer name comes from the
developer account (§6), not the manifest. Consider removing it before upload
so reviewers don't wonder about it.

## 2. Permissions and justifications

Sources:
<https://developer.chrome.com/docs/webstore/program-policies/permissions>
("request the narrowest permissions necessary"),
<https://developer.chrome.com/docs/webstore/cws-dashboard-privacy#list-and-justify-any-permissions>

| Requirement | Status | Evidence |
|---|---|---|
| Only request permissions the code actually uses | ⚠️ | The manifest declares `system.display` and `tabs` (`src/manifest.json:7-10`). `tabs` is used (`chrome.tabs.*` in `src/actions.ts`). **`system.display` is never used** — there is no `chrome.system` or `chrome.display` call anywhere in `src/` or `tests/`. The policy requires removing permissions you don't need; decide whether to drop `system.display` or find what it was for. |
| No host permissions / broad remote code | ✅ | No `host_permissions` in the manifest; the extension contains no fetched code. |
| Justification text for each declared permission in the dashboard (Privacy tab) | 👤 **You only** | The Developer Dashboard lists each manifest permission and asks for a written justification. Draft text you could use: **tabs** — "Chrome Shift moves your selected tabs between browser windows so it must query and manipulate your existing tabs and windows." **system.display** — only needed if you keep the permission; otherwise remove it from the manifest and upload a new version first. |

Source for the dashboard field itself:
<https://developer.chrome.com/docs/webstore/cws-dashboard-privacy>

## 3. Icons

Sources:
<https://developer.chrome.com/docs/webstore/images#extension-icon>,
<https://developer.chrome.com/docs/webstore/cws-dashboard-listing#graphic-assets>

| Requirement | Status | Evidence |
|---|---|---|
| A 128×128 px **PNG** store icon included in the ZIP (manifest `icons` key recommended so the icon also shows in Chrome's UI) | ❌ | No PNG (or any image) exists in the repo; no `icons` key in the manifest. |
| Icon artwork ~96×96 with 16 px transparent padding per side; works on light and dark backgrounds; no built-in edge/bevel/perspective | 👤 **You only** | Design work once the icon is made; see the template guidance in the "Supplying Images" doc above. |

## 4. Privacy disclosures

Source: <https://developer.chrome.com/docs/webstore/cws-dashboard-privacy>
Policy basis: <https://developer.chrome.com/docs/webstore/program-policies/limited-use>
and <https://developer.chrome.com/docs/webstore/program-policies/quality-guidelines>

| Requirement | Status | Evidence |
|---|---|---|
| Single-purpose description stated in the dashboard | 👤 **You only** | The extension is already single-purpose in code (move/attach tabs between windows via keyboard commands, `src/background.ts`). Draft: "Moves browser tabs between windows based on their on-screen position, for use with tiling window managers." |
| Permission justifications filled in | 👤 **You only** | See §2. |
| Data-usage disclosure checkboxes + limited-use certification | 👤 **You only** | Chrome Shift does not collect, transmit, or store any user data — no network calls anywhere in `src/`. On the dashboard, disclose no data types and certify accordingly. The disclosure must match the extension's actual behavior or the item can be removed. |
| Privacy policy URL in the dashboard | 👤 **You only** | No privacy policy page exists for this project. Even with no data collection you should link to a short page stating that the extension collects no data. You'll need to host such a page somewhere (e.g. the project's homepage) — only you can do that. |

## 5. Store listing text and images

Sources:
<https://developer.chrome.com/docs/webstore/cws-dashboard-listing>,
<https://developer.chrome.com/docs/webstore/images>,
<https://developer.chrome.com/docs/webstore/program-policies/listing-requirements>

| Requirement | Status | Evidence |
|---|---|---|
| Summary description (from manifest, ≤ 132 chars) | ✅ | `src/manifest.json:6` |
| Detailed description in the dashboard (no keyword spam, no unattributed testimonials) | 👤 **You only** | Nothing drafted yet. Start with what it does, then details; the extension is designed for sway/tiling-WM users, which is worth stating. |
| Category and language selected | 👤 **You only** | Dashboard action. |
| Store icon 128×128 uploaded to the listing | ❌ | Blocked on §3 — no icon exists. |
| At least 1 screenshot, 1280×800 or 640×400 px, square corners, full bleed (up to 5) | ❌ | No screenshots in the repo. 👤 **You only**: take them of the extension actually moving tabs between windows. |
| Small promo tile 440×280 (optional, but extensions without it rank after those with it) | 👤 **You only** (optional) | Not present. |
| Marquee promo tile 1400×560, YouTube video (optional) | 👤 **You only** (optional) | Not present. |
| Homepage URL / support URL (optional fields) | 👤 **You only** | None set up; the repo has no homepage. Consider linking the source repo. |
| Listing is not missing description/icon/screenshots (blank or missing items are auto-rejected) | ❌ | Until the icon and a screenshot exist, the listing cannot pass review. |

## 6. Developer account

Sources:
<https://developer.chrome.com/docs/webstore/register>,
<https://developer.chrome.com/docs/webstore/set-up-account>,
<https://developer.chrome.com/docs/webstore/program-policies/two-step-verification>

| Requirement | Status | Evidence |
|---|---|---|
| Registered Chrome Web Store developer account + one-time registration fee | 👤 **You only** | No evidence of registration in the repo (nothing to check here). Google's docs describe a one-time fee (currently US$5, shown at registration in the dashboard). |
| Developer email: pick carefully — it can never be changed | 👤 **You only** | Docs strongly recommend a dedicated email you check often. |
| 2-Step Verification enabled on the Google account, **required before publishing or updating** | 👤 **You only** | Outside this repo. |
| Account page complete: publisher name (required), verified contact email (required) | 👤 **You only** | Dashboard action. Physical address only required for paid-item functionality — not applicable here. |
| New publishers may have at most 2 published items | ℹ️ | Platform limit; nothing to do unless you hit it. |

## 7. Upload package

Sources:
<https://developer.chrome.com/docs/webstore/prepare#zip-your-extension-files>,
<https://developer.chrome.com/docs/webstore/publish>,
<https://developer.chrome.com/docs/webstore/program-policies/code-readability>

| Requirement | Status | Evidence |
|---|---|---|
| Production build succeeds | ✅ | `npm run build` produces `dist/manifest.json` + `dist/background.*.js` (Parcel `@parcel/config-webextension`, `.parcelrc`). Verified during this audit. |
| ZIP with `manifest.json` at the archive root (not inside a folder) | ❌ | No zip exists and no packaging script in `package.json`. 👤 **You only**: zip the *contents* of `dist/` (`cd dist && zip -r ../chrome-shift-0.9.0.zip .`) after the icon is added, and re-zip for every version bump. |
| Package ≤ 2 GB | ✅ | `dist/` is tens of KB. |
| Code is not obfuscated; minification is allowed | ✅ | The Parcel production build is minified (`dist/background.*.js`), which the Code Readability policy explicitly permits ("removal of whitespace… shortening of variable and function names… collapsing files together"). No remote/eval-loaded code. |
| Test the built extension in Chrome locally before uploading | 👤 **You only** | "Load unpacked" on `dist/`; verify the `Ctrl+Shift+H/J/K/L` commands and that `detach-tab` (no suggested key, `src/manifest.json:16-18`) is acceptable without one. |
| Test instructions for reviewers (only "if needed") | 👤 **You only** | Recommended here: the feature depends on having multiple browser windows and tiling-WM-like positions, and `detach-tab` has no default shortcut — reviewers will need a sentence explaining how to trigger it. Dashboard: Test instructions tab. |
| Distribution tab: visibility (public), price (free), regions | 👤 **You only** | Dashboard action. |
| Submit for review | 👤 **You only** | Dashboard action after everything above. |

## Blocking gaps, in order

1. ❌ **Icon** — no 128×128 PNG anywhere (blocks §3, §5, and the manifest `icons` key). 👤 design work, then wire into `src/manifest.json` + copy into the package.
2. ⚠️ **`system.display` permission** appears unused by the code — remove it or be ready to justify it (policy: narrowest permissions necessary).
3. ❌ **Screenshot(s)** — at least one 1280×800 PNG/JPEG. 👤
4. ❌ **Zip package** — not built; no script exists. 👤
5. 👤 All dashboard work: account registration/fee, 2SV, publisher name, email verification, single-purpose text, permission justifications, data-usage disclosure, privacy policy URL, detailed description, category, distribution, submit.

Repo-side facts confirmed during this audit: `npm run build` succeeds; `npm run
test` passes (240 tests); `node_modules/.bin/tsc --noEmit` currently fails due
to a pre-existing `rootDir`/`tests` configuration issue unrelated to Web Store
requirements.