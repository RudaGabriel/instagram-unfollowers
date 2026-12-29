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
  <a href="THIRD_PARTY_NOTICES"><img alt="license: MIT" src="https://img.shields.io/badge/license-MIT-6B7280?style=flat"></a>
</p>

<p align="center">
  <img alt="Tampermonkey" src="https://img.shields.io/badge/Tampermonkey-supported-00485B?style=flat&logo=tampermonkey&logoColor=white">
  <img alt="Violentmonkey" src="https://img.shields.io/badge/Violentmonkey-supported-1E2A3A?style=flat">
  <img alt="Greasemonkey" src="https://img.shields.io/badge/Greasemonkey-supported-6B8E23?style=flat">
  <img alt="JavaScript: ES2022" src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=flat&logo=javascript&logoColor=black">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-1572B6?style=flat&logo=css&logoColor=white">
  <img alt="SVG: icons" src="https://img.shields.io/badge/SVG-icons-FFB13B?style=flat&logo=svg&logoColor=black">
  <img alt="Node.js: 22" src="https://img.shields.io/badge/Node.js-22-339933?style=flat&logo=nodedotjs&logoColor=white">
  <img alt="GitHub Actions: sync and release" src="https://img.shields.io/badge/GitHub%20Actions-sync%20and%20release-2088FF?style=flat&logo=githubactions&logoColor=white">
  <img alt="GitHub Gist: update channel" src="https://img.shields.io/badge/GitHub%20Gist-update%20channel-181717?style=flat&logo=github&logoColor=white">
</p>

Instagram doesn't show, in one place, who stopped following you or never followed you back. **Instagram Unfollowers** adds a floating panel to instagram.com that opens the InstagramUnfollowers app, lists those accounts, and lets you unfollow them in batches, along with tools that make the feed easier to use.

A GitHub Actions workflow tracks the latest build published by the InstagramUnfollowers project every 15 minutes, injects it into this userscript, and publishes a new version to a single release. In the browser, the script checks for updates on its own and reloads the page with the new version once it is installed.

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
- **Always current.** New versions arrive through the release and the Gist, and the page reloads with them on its own. See [Automatic updates](#automatic-updates).
- **Two languages.** Portuguese for any Portuguese browser locale (pt-BR, pt-PT, and others) and US English for everything else, detected automatically.
- **Modern interface.** A draggable glass panel, minimizable to a compact bar, with toasts, modals, and SVG icons only.

## Installation

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/), Violentmonkey, or Greasemonkey.
2. Open the latest build and confirm the installation:

   **https://github.com/RudaGabriel/instagram-unfollowers/releases/latest/download/instagram-unfollowers.user.js**

3. Open [instagram.com](https://www.instagram.com/). The **RG Tools** panel appears in the top right corner.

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

Drag the panel by its header to move it. The position is remembered between visits.

## Settings

| Option | Default | Range |
| --- | --- | --- |
| Continuous follow interval | 2 minutes | 1 to 60 minutes |
| Follow limit per hour | 20 | 1 to 60 |
| Follow limit every 24 hours | 100 | 1 to 500 |
| Check for updates automatically | On | On or off |
| Check frequency | 1 hour | 1 to 24 hours |

Saving more than 20 follows per hour or 100 per day shows a risk warning. **Restore defaults** brings every value back to the table above.

## Anti-ads

- **Detection by link.** Every sponsored post carries an ad link. The script hides those posts with CSS at the moment they are rendered, so they never flash on screen and detection works in any language.
- **Label as a fallback.** When the link is missing, the script looks for the sponsored label ("Sponsored", "Paid partnership", "Patrocinado", "Publicidade", "Parceria paga") and checks again as the post finishes loading.
- **Scrolling stays smooth.** Ads are collapsed instead of removed from the layout, and the browser's scroll anchoring is turned off on the feed while Anti-ads is on. This keeps Instagram's infinite feed loading normally.

## Continuous follow and limits

> **Warning:** following accounts automatically violates Instagram's Terms of Use and may lead to a temporary action block or account suspension. Instagram doesn't publish official limits; the defaults below are conservative. Use it at your own risk.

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

1. Every 15 minutes, the **Sync Instagram Unfollowers upstream** workflow fetches the latest build published by the InstagramUnfollowers project.
2. When that build changes, or when the userscript in this repository changes, the workflow injects the build into the userscript, publishes it to the permanent Gist used by `@updateURL`, and replaces the file in the `latest` release.
3. The script checks for a new version every hour (configurable). When Instagram's security policy blocks applying it on the spot, the panel shows an install link.
4. After you install from that link and return to the Instagram tab, the page reloads with the new version. Other open Instagram tabs update too.
5. Tampermonkey also installs new versions through its own automatic update check.

If the upstream page changes format and the build can't be found, the run fails, nothing is published, and the last working version stays in place.

## How it works

```
 InstagramUnfollowers (GitHub Pages)
   └─ sync-upstream.yml, every 15 min ──> scripts/sync-upstream.mjs
                                            ├─ base: *.user.js from this repository
                                            ├─ injects the build into GETFL()
                                            ├─ Gist (@updateURL / @downloadURL)
                                            ├─ scripts/release.sh ──> release "latest"
                                            └─ status/latest.json
 Browser (Tampermonkey) ──> checks the Gist hourly ──> install link ──> automatic reload
```

| File | Purpose |
| --- | --- |
| `Instagram_Doesnt_Follow_You_Back_v*.user.js` | The userscript base code. The workflow injects the upstream build into `GETFL()`. |
| `.github/workflows/sync-upstream.yml` | Scheduled and manual sync, Gist update, and release. |
| `.github/workflows/keepalive.yml` | Monthly maintenance commit that keeps scheduled runs active. |
| `scripts/sync-upstream.mjs` | Fetches the upstream build, injects it, and publishes it. |
| `scripts/release.sh` | Maintains the single `latest` release. |
| `status/latest.json` | Publication status read by the userscript. |
| `assets/` | Project icon (SVG and PNG) and social preview image. |
| `THIRD_PARTY_NOTICES` | License of the bundled InstagramUnfollowers code. |

## Repository setup

1. Create a classic personal access token with only the `gist` scope.
2. In the repository, open **Settings → Secrets and variables → Actions** and add a secret named `GIST_TOKEN` with that token.
3. Open **Actions → Sync Instagram Unfollowers upstream** and click **Run workflow** to validate the first run.
4. The `RG_REPO` constant in the userscript points to this repository. Change only that value if you fork it under another name.

GitHub disables scheduled workflows after 60 days without repository activity. The `keepalive.yml` workflow runs on the 1st of every month, records `status/keepalive.txt`, and confirms the sync workflow is still enabled.

## Security and privacy

- **No password or token in the browser.** The script uses your existing Instagram session and never asks for credentials.
- **Data stays local.** Settings, counters, and the panel position are kept in your browser (`localStorage` and the userscript manager's storage).
- **Network access is limited** to GitHub (`gist.github.com`, `gist.githubusercontent.com`, `raw.githubusercontent.com`) for updates and status.
- **Escaped content.** Names and links read from Instagram are escaped before they reach the panel and the toasts.
- **Token stays on the runner.** `GIST_TOKEN` is used only inside GitHub Actions and must never be placed in the userscript, repository files, or logs.

## Known limitations

- Instagram's security policy blocks applying a new version without a reload, so each update is installed through the link or Tampermonkey's own check.
- The web version of Instagram doesn't list sent follow requests; the data export is required.
- The sponsored label fallback recognizes only English and Portuguese. Detection by ad link works in any language.
- Changes to Instagram's interface can affect Anti-ads and continuous follow until the script is adjusted.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| The panel is gone | Use **Restore panel** in the Tampermonkey menu. |
| The panel shows an install link | Click it, confirm in Tampermonkey, and return to the Instagram tab. |
| Continuous follow stopped | Instagram showed a warning or the page failed to load. Wait before turning it on again. |
| Ads still appear | Make sure Anti-ads is on and the script is on the latest version. |
| The feed doesn't load while scrolling | Update to the latest version; older versions removed ads from the layout. |

## Development

- The base userscript lives in the repository root, with an empty `GETFL()` that the workflow fills with the upstream build.
- Each version has its own file name (`Instagram_Doesnt_Follow_You_Back_vX.Y.Z.user.js`) and a header changelog with only the current version.
- Every change goes through a pull request, a syntax check (`node --check`), and tests of the affected behavior, then triggers the sync workflow on merge.

## Credits and license

**Instagram Unfollowers** is developed and maintained by **Ruda Gabriel**: the userscript, panel, Anti-ads, continuous follow, settings, update system, and GitHub Actions automation. It is an independent project, not affiliated with Instagram or Meta.

The userscript is released under the MIT License. It bundles the code of the InstagramUnfollowers project, which keeps its own MIT license, reproduced in [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES).

> Português: [README.pt-BR.md](README.pt-BR.md)
