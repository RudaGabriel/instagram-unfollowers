<p align="center">
  <img src="assets/social-preview.png" alt="Instagram Unfollowers: see who doesn't follow you back, with a self-updating Tampermonkey userscript" width="100%">
</p>

<h1 align="center">
  <img src="assets/icon.svg" alt="" width="40" height="40" align="top">
  Instagram Unfollowers
</h1>

<p align="center">
  See who doesn't follow you back on Instagram, hide sponsored posts, and keep the script up to date on its own. A userscript for Tampermonkey, Violentmonkey, and Greasemonkey.
</p>

<p align="center">
  <img alt="userscript: v8.5.9" src="https://img.shields.io/badge/userscript-v8.5.9-6366F1?style=flat">
  <img alt="release: latest" src="https://img.shields.io/badge/release-latest-8B5CF6?style=flat">
  <img alt="sync: every 15 min" src="https://img.shields.io/badge/sync-every%2015%20min-22C55E?style=flat">
  <img alt="languages: en-US | pt-BR" src="https://img.shields.io/badge/languages-en--US%20%7C%20pt--BR-0EA5E9?style=flat">
  <a href="LICENSE"><img alt="license: MIT" src="https://img.shields.io/badge/license-MIT-6B7280?style=flat"></a>
</p>

<p align="center">
  <img alt="Tampermonkey" src="https://img.shields.io/badge/Tampermonkey-supported-00485B?style=flat&logo=tampermonkey&logoColor=white">
  <img alt="Violentmonkey" src="https://img.shields.io/badge/Violentmonkey-supported-1E2A3A?style=flat">
  <img alt="Greasemonkey" src="https://img.shields.io/badge/Greasemonkey-supported-6B8E23?style=flat">
  <img alt="JavaScript: ES2022" src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=flat&logo=javascript&logoColor=black">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-1572B6?style=flat&logo=css&logoColor=white">
  <img alt="SVG: icons" src="https://img.shields.io/badge/SVG-icons-FFB13B?style=flat&logo=svg&logoColor=black">
  <img alt="Node.js: 26" src="https://img.shields.io/badge/Node.js-26-339933?style=flat&logo=nodedotjs&logoColor=white">
  <img alt="GitHub Actions: sync and release" src="https://img.shields.io/badge/GitHub%20Actions-sync%20and%20release-2088FF?style=flat&logo=githubactions&logoColor=white">
  <img alt="GitHub Gist: update channel" src="https://img.shields.io/badge/GitHub%20Gist-update%20channel-181717?style=flat&logo=github&logoColor=white">
</p>

Instagram doesn't show, in one place, who stopped following you or never followed you back. **Instagram Unfollowers** adds a floating panel to instagram.com that opens the InstagramUnfollowers app, lists those accounts, and lets you unfollow them in batches, along with tools that make the feed easier to use.

A GitHub Actions workflow checks the InstagramUnfollowers project every 15 minutes. A new build from that project is published here only after it is approved in a pull request. The approved build is then injected into this userscript and published to a Gist and to a single release. In the browser, the script checks for new versions on its own and shows an install link; Tampermonkey does the installation.

## Contents

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Settings](#settings)
- [Anti-ads](#anti-ads)
- [Continuous follow and limits](#continuous-follow-and-limits)
- [Pending follow requests](#pending-follow-requests)
- [Automatic updates](#automatic-updates)
- [How it works](#how-it-works)
- [Repository setup](#repository-setup)
- [Security and privacy](#security-and-privacy)
- [Known limitations](#known-limitations)
- [Troubleshooting](#troubleshooting)
- [Development](#development)
- [Credits and license](#credits-and-license)

## Features

- **Detect Unfollowers.** Opens the InstagramUnfollowers app inside Instagram to list who doesn't follow you back, with search, filters, a whitelist, and batch unfollow.
- **Mark all.** Selects every result across all pages in one click, and stops when there are no pages left.
- **Anti-ads.** Hides sponsored posts the moment they appear, in any language, without breaking feed scrolling. See [Anti-ads](#anti-ads).
- **Continuous follow.** Follows suggested accounts at a safe pace, within hourly and daily limits, and stops at Instagram's first warning. See [Continuous follow and limits](#continuous-follow-and-limits).
- **Pending follow requests.** Reviews and cancels the requests you sent, from Instagram's data export. See [Pending follow requests](#pending-follow-requests).
- **Zoom out and Scroll up.** A compact view of the feed and a back-to-top button centered at the bottom of the screen.
- **Settings.** Follow interval and limits, automatic update checks, and their frequency, with a restore defaults option.
- **Restore panel.** A Tampermonkey menu command that brings the panel back to its default position if it ends up off screen.
- **Always current.** The script checks for new versions on its own and shows an install link when one is available. See [Automatic updates](#automatic-updates).
- **Two languages.** Portuguese for any Portuguese browser locale (pt-BR, pt-PT, and others) and US English for everything else, detected automatically.
- **Modern interface.** A draggable glass panel, minimizable to a compact bar, with toasts, modals, and SVG icons only.

## Installation

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/), Violentmonkey, or Greasemonkey.
2. Open the latest build and confirm the installation:

   **https://github.com/RudaGabriel/instagram-unfollowers-rgtools/releases/latest/download/instagram-unfollowers.user.js**

3. Open [instagram.com](https://www.instagram.com/). The **RG Tools** panel appears on the left, near the top of the screen.

There is a single release, tagged `latest`. Its file is replaced on every update, so the link above always installs the newest build.

## Usage

| Control | What it does |
| --- | --- |
| **Detect Unfollowers** | Opens the InstagramUnfollowers app to scan who doesn't follow you back. |
| **Mark all** | Selects every result on every page. Click again to stop. |
| **Anti-ads** | Turns the sponsored post filter on or off. |
| **Zoom out** | Shrinks the page for a wider view of the feed. |
| **Scroll up** | Shows the back-to-top button. |
| **Continuous follow** | Starts or stops automated following on `/explore/people/`. |
| **Update** (header) | Checks for a new version now. |
| **Settings** (header) | Opens the settings window. |
| **Minimize** (header) | Collapses the panel to a compact bar with the update and restore buttons. |

Drag the panel by its header to move it. The position is remembered between visits. When the InstagramUnfollowers app is open, the panel becomes a bar at the bottom of the screen and returns to its previous size and place when you close the app.

The InstagramUnfollowers app is available in English, Spanish, and Turkish only. On a Portuguese browser it opens in English and shows a notice the first time.

### Batch unfollow

The app lists the accounts that don't follow you back and unfollows them in batches. The batch has these limits and stops:

- **Stop** halts the queue at any time.
- By default, at most 200 unfollows in any 24-hour window.
- When Instagram blocks an action or asks for a checkpoint, the queue stops and new actions wait 24 hours.
- When Instagram refuses your session, the queue stops. Reload the page, log in again, and retry.
- Accounts on your whitelist are left out of the batch.
- An incomplete scan blocks unfollow until you scan again. A scan saved by an older version is ignored, so scan once more.

## Settings

| Option | Default | Range |
| --- | --- | --- |
| Continuous follow interval | 2 minutes | 1 to 60 minutes |
| Follow limit per hour | 20 | 1 to 30 |
| Follow limit every 24 hours | 100 | 1 to 200 |
| Check for updates automatically | On | On or off |
| Check frequency | 1 hour | 1 to 24 hours |

Saving more than 20 follows per hour or 100 per day shows a risk warning. Limits saved above the current maximums are lowered automatically, and you are told. **Restore defaults** fills in every value from the table above, but the values are kept only after you click **Save**.

## Anti-ads

- **Detection by link.** Every sponsored post carries an ad link. The script hides those posts with CSS at the moment they are rendered, so they never flash on screen and detection works in any language.
- **Label as a fallback.** When the link is missing, the script looks for the sponsored label ("Sponsored", "Paid partnership", "Patrocinado", "Publicidade", "Parceria paga") and checks again as the post finishes loading.
- **Scrolling stays smooth.** Ads are collapsed instead of removed from the layout, and the browser's scroll anchoring is turned off on the feed while Anti-ads is on. This keeps Instagram's infinite feed loading normally.

## Continuous follow and limits

> **Warning:** following accounts automatically violates Instagram's Terms of Use and may lead to a temporary action block or account suspension. Instagram doesn't publish official limits; the defaults below are conservative. Use it at your own risk. Limits lower the risk; they don't remove it.

- Runs only on `/explore/people/` and asks for confirmation before it starts.
- Follows one suggested account per interval, within the hourly and daily limits. The count survives page reloads.
- Stops at once when Instagram shows a limit or block warning, and recommends waiting 24 to 48 hours.
- Reloads the page at most 3 times in 10 minutes when the suggestions list doesn't load, then stops with a warning.

## Pending follow requests

Instagram's web version doesn't list the follow requests you sent, so the script reads them from your data export:

1. On Instagram, open **Accounts Center → Your information and permissions → Export your information**.
2. Choose **Export to device**, select only **Followers and following**, and pick the **JSON** format.
3. When the export is ready, download it and find `connections/followers_and_following/pending_follow_requests.json`.
4. Click **Detect Unfollowers** and drag the file into the **Manage Pending Requests** box to review and cancel requests.

## Automatic updates

1. Every 15 minutes, the **Sync Instagram Unfollowers upstream** workflow checks the latest build published by the InstagramUnfollowers project and compares it with the approved copy in `upstream/`. GitHub can delay scheduled runs by hours; delays of 4 to 8 hours were observed.
2. A build that differs from the approved one is **not** published. The workflow opens one issue, or updates the open one, asking for review. A closed issue is not reopened for the same build.
3. To approve a new build, run `node scripts/sync-upstream.mjs --approve` on a branch. It saves the build in `upstream/approved-bundle.js` and its SHA-256 in `upstream/approved.json`. Open a pull request and merge it. The merge runs the sync workflow.
4. When the approved build or the userscript in this repository changes, the workflow injects the build into the userscript, publishes it to the permanent Gist used by `@updateURL`, and replaces the file in the `latest` release.
5. Each publication gets the version `8.<timestamp>`, where the timestamp is the current time in milliseconds. If that number is not higher than the current version, the last number goes up by one.
6. The script checks for a new version every hour (configurable). When one is available, the panel and a notice show an install link. Tampermonkey also installs new versions through its own automatic check.
7. The update check never runs downloaded code and never reloads the page. Installing is done through the install link or by Tampermonkey.

If the upstream page changes format and the build can't be found, the workflow warns, keeps the approved build, and publishes nothing new from the project.

## How it works

```
 InstagramUnfollowers (GitHub Pages)
   └─ sync-upstream.yml, every 15 min ──> scripts/sync-upstream.mjs
                                            ├─ compares with upstream/approved.json (SHA-256)
                                            ├─ base: *.user.js from this repository
                                            ├─ injects the approved build into GETFL()
                                            ├─ Gist (@updateURL / @downloadURL)
                                            ├─ scripts/release.sh ──> release "latest"
                                            └─ status/latest.json
 Browser (Tampermonkey) ──> checks the Gist hourly ──> install link ──> Tampermonkey installs
```

| File | Purpose |
| --- | --- |
| `Instagram_Doesnt_Follow_You_Back_v*.user.js` | The userscript base code. The workflow injects the approved build into `GETFL()`. |
| `upstream/approved.json`, `upstream/approved-bundle.js` | The approved build of the InstagramUnfollowers project and its SHA-256. |
| `.github/workflows/sync-upstream.yml` | Scheduled and manual sync, Gist update, and release. |
| `.github/workflows/ci.yml` | Checks for pull requests and pushes to `main`: syntax, build, and tests. |
| `.github/workflows/keepalive.yml` | Monthly maintenance commit that keeps scheduled runs active. |
| `scripts/sync-upstream.mjs` | Compares the upstream build, builds the userscript, and publishes it. |
| `scripts/upstream-patches.mjs` | Adjustments applied to the approved build. |
| `scripts/upstream-runtime.js` | Support code placed before the build in `GETFL()`. |
| `scripts/release.sh` | Maintains the single `latest` release. |
| `status/latest.json` | Publication status read by the userscript. |
| `assets/` | Project icon (SVG and PNG) and social preview image. |
| `LICENSE` | MIT license of this repository. |
| `THIRD_PARTY_NOTICES` | License of the bundled InstagramUnfollowers code. |
| `CHANGELOG.md` | Notable changes, starting with the unreleased section. |

## Repository setup

1. Create a classic personal access token with only the `gist` scope.
2. In the repository, open **Settings → Secrets and variables → Actions** and add a secret named `GIST_TOKEN` with that token.
3. Open **Actions → Sync Instagram Unfollowers upstream** and click **Run workflow** to validate the first run.
4. The `RG_REPO` constant in the userscript sets the install link and the status file address. It points to `RudaGabriel/instagram-unfollowers-rgtools`. If you fork this repository or rename it, change that value too.

GitHub disables scheduled workflows after 60 days without repository activity. The `keepalive.yml` workflow runs on the 1st of every month, records `status/keepalive.txt`, and confirms the sync workflow is still enabled.

## Security and privacy

- **No password or token in the browser.** The script uses your existing Instagram session and never asks for credentials.
- **Data stays local.** Settings, counters, and the panel position are kept in your browser (`localStorage` and the userscript manager's storage).
- **Network access is limited** to GitHub (`gist.github.com`, `gist.githubusercontent.com`, `raw.githubusercontent.com`) for updates and status.
- **Escaped content.** Names and links read from Instagram are escaped before they reach the panel and the toasts.
- **Token stays on the runner.** `GIST_TOKEN` is used only inside GitHub Actions and must never be placed in the userscript, repository files, or logs.

## Known limitations

- The script never installs a new version by itself. Each update is installed through the install link or by Tampermonkey's own check.
- The web version of Instagram doesn't list sent follow requests; the data export is required.
- The sponsored label fallback recognizes only English and Portuguese. Detection by ad link works in any language.
- Changes to Instagram's interface can affect Anti-ads and continuous follow until the script is adjusted.
- Automation can lead to an action block or suspension by Instagram. The limits reduce that risk; they do not eliminate it.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| The panel is gone | Use **Restore panel** in the Tampermonkey menu. |
| The panel shows an install link | Click it, confirm in Tampermonkey, then reload the Instagram tab. |
| Continuous follow stopped | Instagram showed a warning or the page failed to load. Wait before turning it on again. |
| Ads still appear | Make sure Anti-ads is on and the script is on the latest version. |
| The feed doesn't load while scrolling | Update to the latest version; older versions removed ads from the layout. |

## Development

- The base userscript lives in the repository root, with an empty `GETFL()` that the workflow fills with the approved build.
- Each version has its own file name (`Instagram_Doesnt_Follow_You_Back_vX.Y.Z.user.js`) and a header changelog with only the current version.
- The tests are in `tests/` and run with `node --test tests/*.test.mjs`.
- Every change goes through a pull request, and every pull request goes through the CI workflow (`.github/workflows/ci.yml`): a syntax check (`node --check`), a build of the userscript, and the tests. Merging into `main` runs the sync workflow when the userscript, `upstream/`, `scripts/`, or `THIRD_PARTY_NOTICES` change.

## Credits and license

**Instagram Unfollowers** is developed and maintained by **Ruda Gabriel**: the userscript, panel, Anti-ads, continuous follow, settings, update system, and GitHub Actions automation. It is an independent project, not affiliated with Instagram or Meta.

The userscript is released under the [MIT License](LICENSE). It bundles the code of the InstagramUnfollowers project, third-party software that keeps its own MIT license, reproduced in [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES).

> Português: [README.pt-BR.md](README.pt-BR.md)
