<p align="center"><img src="assets/icon-512.png" alt="Instagram Unfollowers icon" width="112" height="112"></p>

<h1 align="center">Instagram Unfollowers</h1>

A Tampermonkey userscript that shows who doesn't follow you back on Instagram, with a floating control panel, an ad blocker for the feed, and updates that install themselves. A GitHub Actions workflow keeps it in sync with the latest published build of the [InstagramUnfollowers](THIRD_PARTY_NOTICES) project.

> Português: [README.pt-BR.md](README.pt-BR.md)

## Install

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/), Violentmonkey, or Greasemonkey.
2. Open the latest build and confirm the installation:

   **https://github.com/RudaGabriel/instagram-unfollowers/releases/latest/download/instagram-unfollowers.user.js**

3. Go to [instagram.com](https://www.instagram.com/). The **RG Tools** panel appears in the top right corner.

There is a single release, tagged `latest`. Its file is replaced on every update, so the link above always points to the newest build.

## Features

- **Detect Unfollowers:** opens the InstagramUnfollowers app to list the accounts that don't follow you back, with search, filters, whitelist, and batch unfollow.
- **Pending follow requests:** inside Detect Unfollowers, the **Manage Pending Requests** box reads the `pending_follow_requests.json` file from your Instagram data export, so you can review and cancel requests you sent.
- **Mark all:** selects every result across all pages.
- **Anti-ads:** hides sponsored posts the moment they appear, without breaking feed scrolling. Detection relies on the ad link inside each sponsored post, so it works in any language, with the "Sponsored" label as a fallback.
- **Continuous follow:** follows suggested accounts on `/explore/people/` at a safe pace (default: one action every 2 minutes, up to 20 per hour and 100 per 24 hours). It stops at Instagram's first limit or block warning.
- **Zoom out and Scroll up:** a compact feed view and a back-to-top button.
- **Settings:** follow interval and limits, automatic update checks, and check frequency, with a restore defaults option.
- **Restore panel:** a Tampermonkey menu command that brings the panel back if it ends up off screen.
- **Language:** Portuguese for any Portuguese browser locale, US English for everything else.

> **Warning:** automated following violates Instagram's Terms of Use and may lead to an action block or account suspension. Use it at your own risk.

## How updates work

1. Every 15 minutes, the **Sync Instagram Unfollowers upstream** workflow fetches the latest build published by the InstagramUnfollowers project.
2. When that build changes, or when the userscript in this repository changes, the workflow injects the new build into the userscript, publishes it to the permanent Gist used by `@updateURL`, and replaces the file in the `latest` release.
3. In the browser, the userscript checks for a new version every hour. When Instagram's security policy blocks applying it on the spot, the panel shows an install link. After you install it, the Instagram tab reloads with the new version, and other open tabs update too.
4. Tampermonkey also installs new versions through its own automatic update check.

If the upstream page changes format and the build can't be found, the run fails, nothing is published, and the last working version stays in place.

## Repository setup

1. Create a classic personal access token with only the `gist` scope.
2. In the repository, open **Settings → Secrets and variables → Actions** and add a secret named `GIST_TOKEN` with that token.
3. Open **Actions → Sync Instagram Unfollowers upstream** and click **Run workflow** to validate the first run.
4. The `RG_REPO` constant in the userscript points to this repository. Change only that value if you fork it under another name.

GitHub disables scheduled workflows after 60 days without repository activity. The `keepalive.yml` workflow runs on the 1st of every month, records `status/keepalive.txt`, and confirms the sync workflow is still enabled.

## Files

| File | Purpose |
| --- | --- |
| `Instagram_Doesnt_Follow_You_Back_v*.user.js` | The userscript (base code; the workflow injects the upstream build). |
| `.github/workflows/sync-upstream.yml` | Scheduled and manual sync, Gist update, and release. |
| `.github/workflows/keepalive.yml` | Monthly maintenance commit that keeps scheduled runs active. |
| `scripts/sync-upstream.mjs` | Fetches the upstream build, injects it, and publishes. |
| `scripts/release.sh` | Maintains the single `latest` release. |
| `status/latest.json` | Publication status read by the userscript. |
| `assets/` | Project icon (SVG and PNG) and social preview image. |
| `THIRD_PARTY_NOTICES` | License of the bundled InstagramUnfollowers code. |

## Security

- Never put `GIST_TOKEN` in the userscript, in repository files, or in logs. The workflow uses it only on the GitHub Actions runner.
- The workflow's built-in `GITHUB_TOKEN` only needs `contents: write` to update the status file and the release.

## License

The userscript is released under the MIT License. The bundled InstagramUnfollowers code keeps its own MIT license, reproduced in [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES).
