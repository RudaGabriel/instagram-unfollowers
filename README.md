<p align="center">
  <img src="assets/banner-en.png" alt="Instagram Unfollowers: identify who does not follow you back on Instagram, with safety limits, directly in the browser" width="100%">
</p>

<h1 align="center">
  <img src="assets/icon.svg" alt="" width="40" height="40" align="top">
  Instagram Unfollowers
</h1>

<p align="center">
  Userscript that identifies who does not follow you back on Instagram, allows unfollowing in batches with safety limits, and hides sponsored posts.
</p>

<p align="center">
  <img alt="codebase: v8.5.9" src="https://img.shields.io/badge/codebase-v8.5.9-6366F1?style=flat">
  <img alt="platform: instagram.com" src="https://img.shields.io/badge/platform-instagram.com-0E7490?style=flat&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCcgZmlsbD0nbm9uZScgc3Ryb2tlPSd3aGl0ZScgc3Ryb2tlLXdpZHRoPScyLjInIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCc%2BPGNpcmNsZSBjeD0nMTInIGN5PScxMicgcj0nOScvPjxwYXRoIGQ9J00zIDEyaDE4Jy8%2BPHBhdGggZD0nTTEyIDNjMi42IDIuNiAzLjggNS42IDMuOCA5cy0xLjIgNi40LTMuOCA5Yy0yLjYtMi42LTMuOC01LjYtMy44LTlTOS40IDUuNiAxMiAzeicvPjwvc3ZnPg%3D%3D">
  <img alt="languages: en-US | pt-BR | es | tr" src="https://img.shields.io/badge/languages-en--US%20%7C%20pt--BR%20%7C%20es%20%7C%20tr-16A34A?style=flat">
  <img alt="sync: automatic" src="https://img.shields.io/badge/sync-automatic-0891B2?style=flat&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCcgZmlsbD0nbm9uZScgc3Ryb2tlPSd3aGl0ZScgc3Ryb2tlLXdpZHRoPScyLjInIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCc%2BPHBhdGggZD0nTTIwLjUgMTJhOC41IDguNSAwIDEgMS0yLjUtNicvPjxwYXRoIGQ9J00yMC41IDR2NWgtNScvPjwvc3ZnPg%3D%3D">
  <a href="https://github.com/RudaGabriel/instagram-unfollowers-rgtools/actions/workflows/ci.yml"><img alt="CI: status of the checks on the main branch" src="https://img.shields.io/github/actions/workflow/status/RudaGabriel/instagram-unfollowers-rgtools/ci.yml?branch=main&style=flat&label=CI&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCcgZmlsbD0nbm9uZScgc3Ryb2tlPSd3aGl0ZScgc3Ryb2tlLXdpZHRoPScyLjInIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCc%2BPGNpcmNsZSBjeD0nMTInIGN5PScxMicgcj0nOScvPjxwYXRoIGQ9J004LjIgMTIuNGwyLjYgMi42IDUtNS4yJy8%2BPC9zdmc%2B"></a>
  <a href="LICENSE"><img alt="license: MIT" src="https://img.shields.io/badge/license-MIT-6B7280?style=flat"></a>
</p>

<p align="center">
  <a href="#instalacao">Install</a> | <a href="#uso">Usage</a> | <a href="#lote">Batch unfollow</a> | <a href="#configuracoes">Settings</a> | <a href="#anuncios">Hide ads</a> | <a href="#seguir">Continuous following</a> | <a href="#pendentes">Pending requests</a> | <a href="#atualizacoes">Updates</a> | <a href="#seguranca">Security</a> | <a href="#problemas">Troubleshooting</a>
</p>

<p align="center">
  <img src="assets/icones/tecnologias.svg" alt="" width="18" height="18" align="absmiddle"> <b>English</b> | <a href="README.pt-BR.md">Português</a>
</p>

Instagram does not show, in one place, the accounts that stopped following you or never followed you back. **Instagram Unfollowers** adds to instagram.com a **floating panel** that opens the InstagramUnfollowers app, lists those accounts, and allows you to **unfollow them in batches**, with a limit every 24 hours and a whitelist. The panel also hides sponsored posts and provides other browsing tools.

![List of accounts that do not follow you back in the InstagramUnfollowers app, with the RG Tools panel open on the left](assets/capturas/principal-en.png)

## <img src="assets/icones/capturas.svg" alt="" width="24" height="24" align="absmiddle"> Screenshots

The screenshots were taken with the script on a test page, using fictitious accounts.

| Home screen | Results list |
|---|---|
| ![Home screen of the app, with the Run Scan button, the Manage Pending Requests area, and the panel collapsed at the left edge](assets/capturas/inicial-en.png) | ![Scan result, with filters, counters, three selected accounts, and the Unfollow button](assets/capturas/lista-en.png) |

| Script panel | Settings |
|---|---|
| ![RG Tools panel with the buttons Detect who does not follow back, Select all, Reduce list, Back to top, Hide ads, and Continuous following](assets/capturas/painel-en.png) | ![Settings window with the interval, the follow limits, and the update options](assets/capturas/configuracoes-en.png) |

| Language menu | Batch result |
|---|---|
| ![Language menu open in the app toolbar, with English, Español, Türkçe, and Português (Brasil)](assets/capturas/idiomas-en.png) | ![Finished queue, with three unfollowed accounts, one account kept because it follows the user, and the matching notice in the corner of the screen](assets/capturas/lote-en.png) |

**Pending follow requests:** the follow requests sent by the user are read from Instagram's data export and can be reviewed and cancelled in batches:

<p align="center">
  <img src="assets/capturas/pedidos-en.png" alt="Pending Requests screen with requests grouped by month, batch verification, and the Cancel / Unfollow button" width="640">
</p>

## <img src="assets/icones/recursos.svg" alt="" width="24" height="24" align="absmiddle"> Features

- **Detect who does not follow back.** Opens the InstagramUnfollowers app inside Instagram and lists the accounts that do not follow you back, with search, filters, a whitelist, and an option to unfollow in batches.
- **Select all and Clear all.** The same button selects the results of all pages in the list or, with everything selected, clears the selection.
- **Hide ads.** Hides sponsored posts as soon as they are displayed, in any language, without interrupting feed scrolling. See [Hide ads](#anuncios).
- **Continuous following.** Follows suggested accounts at a set interval, within hourly and daily limits, and stops at the first Instagram warning. See [Continuous following](#seguir).
- **Pending follow requests.** Allows you to review and cancel the requests sent, based on the Instagram data export. See [Pending follow requests](#pendentes).
- **Reduce list and Back to top.** Switches the app list between 100% and 70% of its size and adds, at the center of the bottom of the screen, a button to return to the top of the page.
- **Settings.** Groups the interval and limits of the Continuous following function, the automatic update check and its frequency, with an option to restore the defaults.
- **Restore panel.** Command in the Tampermonkey menu that opens the panel again if it does not appear.
- **Update notice.** The script checks for a new version and shows an install link when one is available. See [Updates](#atualizacoes).
- **Four languages.** The app, the panel, and the notices are available in English, Brazilian Portuguese, Spanish, and Turkish. The language follows the browser, with English for the rest, and can be selected in the app menu.
- **Standardized interface.** The panel stays collapsed at the left edge of the screen until it is opened, and all icons are drawn in SVG.

<a id="instalacao"></a>

## <img src="assets/icones/instalacao.svg" alt="" width="24" height="24" align="absmiddle"> Installation in 3 steps

> **Requirements:** a browser with a userscript manager and an Instagram account with an active session.

1. **Install a userscript manager:** [Tampermonkey](https://www.tampermonkey.net/), Violentmonkey, or Greasemonkey.
2. **Open the install link** and confirm in the manager: **[instagram-unfollowers.user.js](https://github.com/RudaGabriel/instagram-unfollowers-rgtools/releases/latest/download/instagram-unfollowers.user.js)**.
3. **Open [instagram.com](https://www.instagram.com/).** The **RG Tools** panel stays collapsed in a tab at the left edge, halfway down the screen. Select the tab to open it.

> **Note:** there is a single release, named `latest`. Its file is replaced on each update; therefore, the link above always installs the most recent version.

---

<a id="uso"></a>

## <img src="assets/icones/uso.svg" alt="" width="24" height="24" align="absmiddle"> Panel usage

| Control | Function |
|---|---|
| <img src="assets/icones/lote.svg" alt="" width="18" height="18" align="absmiddle"> **Detect who does not follow back** | Opens the InstagramUnfollowers app. To start the scan, select **Run Scan**. With a list on the screen, the button becomes **Scan again**. While **Continuous following** is enabled, the app does not open, and a notice asks you to disable it first. |
| <img src="assets/icones/uso.svg" alt="" width="18" height="18" align="absmiddle"> **Select all** | Selects the results on all pages. During selection, the button becomes **Stop**; with everything selected, it becomes **Clear all**. |
| <img src="assets/icones/anuncios.svg" alt="" width="18" height="18" align="absmiddle"> **Hide ads** | Turns the sponsored post filter on or off. |
| <img src="assets/icones/reduzir.svg" alt="" width="18" height="18" align="absmiddle"> **Reduce list** | Shows the app list at 70% of its size and becomes **Enlarge list**, which returns it to 100%. The Instagram page is not changed. |
| <img src="assets/icones/topo.svg" alt="" width="18" height="18" align="absmiddle"> **Back to top** | Turns the button that returns to the top of the page on or off. |
| <img src="assets/icones/seguir.svg" alt="" width="18" height="18" align="absmiddle"> **Continuous following** | Starts or stops the function, which operates only on `/explore/people/`. |
| <img src="assets/icones/atualizacao.svg" alt="" width="18" height="18" align="absmiddle"> **Update** (header) | Checks for a new version now. |
| <img src="assets/icones/configuracoes.svg" alt="" width="18" height="18" align="absmiddle"> **Settings** (header) | Opens the settings window. |
| <img src="assets/icones/minimizar.svg" alt="" width="18" height="18" align="absmiddle"> **Collapse to the edge** (header) | Collapses the panel into the tab at the left edge. The Esc key has the same effect. |

The panel opens next to the left edge, and its open or collapsed state is kept between visits. When the InstagramUnfollowers app opens, the panel collapses and can be opened over it, with the number of selected accounts and the safety pauses in the status.

> **Language:** in the app toolbar, the button with the language code opens the list English, Español, Türkçe, and Português (Brasil). The choice also applies to the panel and the notices, and is kept between visits.

<a id="lote"></a>

### <img src="assets/icones/lote.svg" alt="" width="20" height="20" align="absmiddle"> Batch unfollow

The app lists the accounts that do not follow you back and unfollows the selected accounts, one after another. The queue follows these protections:

| Situation | Behavior |
|---|---|
| Manual interruption | The **Stop** button halts the queue at any time. |
| 24-hour limit | By default, at most **200 accounts** are unfollowed in any 24-hour period. |
| Instagram block or verification request | The queue stops, and new actions wait for 24 hours. |
| Session refused by Instagram | The queue stops. Reload the page, log in again, and repeat the operation. |
| Whitelist accounts | Not included in the batch. |
| Check before each account | Instagram is queried to confirm whether the account follows you. Accounts that follow you are kept and do not count toward the limit. |
| Check without a valid response | The account is kept. After 3 consecutive failures, the queue stops and shows the reason. |
| Incomplete scan | The unfollow option is blocked until a new scan is completed. |
| Scan saved by an earlier version | It is ignored. Run the scan again once. |

---

<a id="configuracoes"></a>

## <img src="assets/icones/configuracoes.svg" alt="" width="24" height="24" align="absmiddle"> Settings

| Option | Default | Accepted values |
|---|---|---|
| Continuous following interval | 2 minutes | 1 to 60 minutes |
| Limit of accounts followed per hour | 20 | 1 to 30 |
| Limit of accounts followed every 24 hours | 100 | 1 to 200 |
| Check for updates automatically | Enabled | Enabled or disabled |
| Update check frequency | 1 hour | 1 to 24 hours |

- **High values.** When more than 20 accounts per hour or 100 per day are saved, a risk warning is shown.
- **Earlier limits.** Saved values above the current maximums are reduced automatically, and the user is notified.
- **Restore defaults.** The button fills in the values in the table above, which take effect only after **Save** is selected.

---

<a id="anuncios"></a>

## <img src="assets/icones/anuncios.svg" alt="" width="24" height="24" align="absmiddle"> Hide ads

- **Detection by link.** Sponsored posts contain an ad link. The script hides them with CSS at the moment they are displayed, in any language.
- **Label as reinforcement.** When the link is not found, the script looks for the sponsored label (for example, "Patrocinado", "Publicidade", "Parceria paga", "Sponsored" or "Paid partnership") and checks again while the post finishes loading.
- **Scrolling preserved.** Ads are collapsed, not removed from the page structure, and the browser's scroll anchoring is turned off on the feed while the function is on. This keeps Instagram's feed loading normally.

---

<a id="seguir"></a>

## <img src="assets/icones/seguir.svg" alt="" width="24" height="24" align="absmiddle"> Continuous following

> **Warning:** following accounts automatically violates Instagram's Terms of Use and may result in a temporary action block or account suspension. Instagram does not publish official limits, and the default values of this script are conservative. Use is the user's responsibility. The limits reduce the risk, but do not eliminate it.

- **Page and confirmation.** The function operates only on `/explore/people/` and asks for confirmation before it starts.
- **Pace.** Each suggested account is followed after an interval, within the hourly and daily limits. The count is kept after the page is reloaded.
- **Stop on warning.** The function stops at once when Instagram shows a limit or block warning. Waiting at least 24 to 48 hours is recommended.
- **List not loaded.** The page is reloaded at most 3 times in 10 minutes when the suggestions list does not load. Then the function stops, and a warning is shown.

---

<a id="pendentes"></a>

## <img src="assets/icones/pendentes.svg" alt="" width="24" height="24" align="absmiddle"> Pending follow requests

The web version of Instagram does not list the follow requests sent by the user. For this reason, the script reads them from the data export:

1. On Instagram, open *Accounts Center > Your information and permissions > Export your information*.
2. Choose the export to device, select only **Followers and following**, and set the format to **JSON**.
3. When the export is ready, download it and locate `pending_follow_requests.json` in the `connections/followers_and_following` folder.
4. In the panel, select **Detect who does not follow back** and drag the file into the **Manage Pending Requests** area to review and cancel the requests. Accounts that already accepted the request are unfollowed only after the check confirms that they do not follow you.

---

<a id="atualizacoes"></a>

## <img src="assets/icones/atualizacao.svg" alt="" width="24" height="24" align="absmiddle"> Updates

The script checks every hour for a new version; the frequency can be changed in [Settings](#configuracoes). When a new version is available, the panel and a notice show an install link. Tampermonkey also installs new versions through its own automatic check.

> **Guarantee:** the update check never runs downloaded code and never reloads the page. Installation is done through the install link or by Tampermonkey.

<details>
<summary><b>How versions are published</b></summary>

1. The **Sync Instagram Unfollowers upstream** workflow is scheduled to check every 15 minutes the version published by the InstagramUnfollowers project and compare it with the approved copy in `upstream/`. GitHub can delay scheduled runs by several hours; delays of 4 to 8 hours have been observed.
2. A version that differs from the approved one is **not** published. The workflow opens an issue asking for review, or updates the issue already open. A closed issue is not reopened for the same version.
3. When the approved version or the userscript in this repository changes, the workflow inserts the approved code into the userscript, publishes the result to the permanent Gist used by `@updateURL`, and replaces the file in the `latest` release.
4. Each publication receives the version `8.<timestamp>`, where the timestamp is the current time in milliseconds. If that value is not greater than the current version, the last number of the current version is increased by one.

If the page of the original project changes format and the code cannot be found, the workflow issues a warning, keeps the approved version, and does not publish any new code from the project.
</details>

<details>
<summary><b>How to approve a new version of the upstream project</b></summary>

1. On a branch, run `node scripts/sync-upstream.mjs --approve`. The command writes the code to `upstream/approved-bundle.js` and the corresponding SHA-256 to `upstream/approved.json`.
2. Review the changes and open a pull request.
3. Merge it, which starts the sync workflow.
</details>

---

## <img src="assets/icones/funcionamento.svg" alt="" width="24" height="24" align="absmiddle"> How it is organized

The code goes through the following steps, from the original project to the browser:

1. **Check.** Scheduled every 15 minutes, GitHub Actions compares, by SHA-256, the code published by the InstagramUnfollowers project with the approved code.
2. **Assembly.** `scripts/sync-upstream.mjs` inserts the approved code into the `GETFL()` function of the userscript in this repository.
3. **Publication.** The result is sent to the Gist and to the `latest` release, and the state is recorded in `status/latest.json`.
4. **Notice.** In the browser, the script checks the Gist every hour and shows the install link when a new version is available.
5. **Installation.** The new version is installed by Tampermonkey.

<details>
<summary><b>Repository files</b></summary>

- `Instagram_Doesnt_Follow_You_Back_v*.user.js`: base code of the userscript, into which the workflow inserts the approved code.
- `upstream/approved.json` and `upstream/approved-bundle.js`: approved code of the InstagramUnfollowers project and the corresponding SHA-256.
- `.github/workflows/sync-upstream.yml`: scheduled and manual synchronization, update of the Gist and the release.
- `.github/workflows/ci.yml`: checks on pull requests and on pushes to `main`: syntax, assembly, and tests.
- `.github/workflows/keepalive.yml`: monthly maintenance commit, which keeps the scheduled runs active.
- `scripts/sync-upstream.mjs`: checks the code of the original project, assembles the userscript, and publishes it.
- `scripts/upstream-patches.mjs`: adjustments applied to the approved code.
- `scripts/upstream-pt.mjs`: texts of the app in Brazilian Portuguese.
- `scripts/upstream-runtime.js`: support code inserted before the approved code in `GETFL()`.
- `scripts/release.sh`: maintains the single `latest` release.
- `status/latest.json`: publication status, read by the userscript.
- `tests/`: automated tests.
- `assets/`: project icon (SVG and PNG), banners, section icons, screenshots, and social preview image.
- `LICENSE`: MIT license of this repository.
- `THIRD_PARTY_NOTICES`: license of the InstagramUnfollowers code included in the userscript.
- `CHANGELOG.md`: notable changes, starting with the unreleased section.
</details>

<details>
<summary><b>Repository setup</b></summary>

1. Create a classic personal access token with only the `gist` scope.
2. In the repository, open *Settings > Secrets and variables > Actions* and create a secret named `GIST_TOKEN` with that token.
3. Open *Actions > Sync Instagram Unfollowers upstream* and select **Run workflow** to validate the first run.
4. In a fork or after renaming the repository, change the `RG_REPO` constant of the userscript. It defines the address of the install link and of the status file, and points to `RudaGabriel/instagram-unfollowers-rgtools`.

GitHub disables scheduled runs after 60 days without activity in the repository. The `keepalive.yml` workflow runs on the 1st day of each month, writes `status/keepalive.txt`, and ensures that the synchronization remains enabled.
</details>

---

<a id="seguranca"></a>

## <img src="assets/icones/seguranca.svg" alt="" width="24" height="24" align="absmiddle"> Security and privacy

- **No password requested.** The script uses the Instagram session already open in the browser and never asks for credentials.
- **Data stays local.** Settings, counters, and the panel state are kept in `localStorage` and in the storage of the userscript manager.
- **Restricted external access.** For updates and status, the script accesses only GitHub (`gist.github.com`, `gist.githubusercontent.com`, and `raw.githubusercontent.com`).
- **Escaped content.** Names and links read from Instagram are escaped before they are displayed in the panel and in the notices.
- **Token restricted to GitHub Actions.** `GIST_TOKEN` is used only in the workflows and must not be included in the userscript, in repository files, or in logs.

---

## <img src="assets/icones/limitacoes.svg" alt="" width="24" height="24" align="absmiddle"> Known limitations

- The script does not install new versions by itself. Each update is installed through the install link or by the Tampermonkey check.
- The web version of Instagram does not list the follow requests sent; the data export is required.
- The sponsored label check recognizes only Portuguese and English. Detection by ad link works in any language.
- Changes to the Instagram interface may affect Hide ads and Continuous following until the script is adjusted.
- Automation may result in an action block or suspension of the account by Instagram. The limits reduce this risk, but do not eliminate it.

---

<a id="problemas"></a>

## <img src="assets/icones/problemas.svg" alt="" width="24" height="24" align="absmiddle"> Troubleshooting

| Symptom | What to do |
|---|---|
| The panel does not appear on the screen | Select **Restore panel** in the Tampermonkey menu. |
| The panel shows an install link | Open the link, confirm in Tampermonkey, and reload the Instagram page. |
| The Continuous following function was stopped | Instagram displayed a warning, or the page did not load. Wait before enabling it again. |
| Ads remain visible | Check that **Hide ads** is enabled and that the script is on the latest version. |
| The feed does not load while scrolling | Install the latest version. Earlier versions removed the ads from the page structure. |
| The unfollow option is blocked | The scan is incomplete. Run a new scan and wait for it to finish. |

---

## <img src="assets/icones/tecnologias.svg" alt="" width="24" height="24" align="absmiddle"> Technologies

<p align="center">
  <img alt="Tampermonkey: compatible" src="https://img.shields.io/badge/Tampermonkey-compatible-00485B?style=flat&logo=tampermonkey&logoColor=white">
  <img alt="Violentmonkey: compatible" src="https://img.shields.io/badge/Violentmonkey-compatible-1E2A3A?style=flat">
  <img alt="Greasemonkey: compatible" src="https://img.shields.io/badge/Greasemonkey-compatible-6B8E23?style=flat">
  <img alt="JavaScript: ES2022" src="https://img.shields.io/badge/JavaScript-ES2022-B59F00?style=flat&logo=javascript&logoColor=F7DF1E">
  <img alt="Node.js: 26" src="https://img.shields.io/badge/Node.js-26-339933?style=flat&logo=nodedotjs&logoColor=white">
  <img alt="GitHub Actions: sync and release" src="https://img.shields.io/badge/GitHub%20Actions-sync%20and%20release-2088FF?style=flat&logo=githubactions&logoColor=white">
</p>

| Technology | Purpose |
|---|---|
| JavaScript, CSS, and SVG icons | Panel, notices, and dialogs on instagram.com. |
| InstagramUnfollowers, third-party code | Account checks, list, and queue for unfollowing. |
| Node.js and GitHub Actions | Assembly, tests, and publication. |
| GitHub Gist and GitHub Releases | Update channel and install file. |

---

## <img src="assets/icones/desenvolvimento.svg" alt="" width="24" height="24" align="absmiddle"> Tests and development

```bash
# Runs the tests
node --test tests/*.test.mjs

# Assembles the userscript in dist/, without publishing
node scripts/sync-upstream.mjs --build
```

- The base userscript is in the root of the repository, with an empty `GETFL()` function, filled by the workflow with the approved code.
- Each version has its own file name (`Instagram_Doesnt_Follow_You_Back_vX.Y.Z.user.js`), and the header contains only the changes of the current version.
- Every change is made through a pull request and goes through the CI workflow, which checks the syntax with `node --check`, assembles the userscript, and runs the tests.
- The merge into `main` starts the synchronization when there are changes in the userscript, in `upstream/`, in `scripts/`, or in `THIRD_PARTY_NOTICES`.

The change history is in [`CHANGELOG.md`](CHANGELOG.md).

---

<div align="center">

## <img src="assets/icones/autoria.svg" alt="" width="24" height="24" align="absmiddle"> Authorship and license

**Instagram Unfollowers** is developed and maintained by **Ruda Gabriel**: the userscript, the panel, the Hide ads and Continuous following functions, the settings, the update system, and the GitHub Actions automation.

The userscript includes the code of the InstagramUnfollowers project, third-party software that keeps its own MIT license, reproduced in [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES).

This is an independent project, not affiliated with Instagram or Meta.

Copyright (c) 2026 Ruda Gabriel. Distributed under the [MIT license](LICENSE).

</div>
