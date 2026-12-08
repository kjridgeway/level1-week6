# Day 30: test record

Review the existing Day 29 app. These are regression/workflow observations; Assignment 2 separately records the deployed mini-project checks.

**Browser/version:** VS Code integrated browser, Chromium 150.0.7871.250 (Electron 43.8.13)

**Date:** December 7, 2026

**Page/path tested:** Local `Day-29/index.html`

The expected column is a target, not proof. Results below are from browser checks after the noted markup repair.

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Day 29 initial page: all three activities display with an accurate count. | Pikachu's Thunder Training, Pikachu's Forest Adventure, and Charmander's Fire Training displayed; status said “3 activities found.” Each target ID occurred once after repair. | Pass after repair |
| Known match → no match → spaces reset: correct rows/status each time; no stale/duplicate rows. | `charmander` showed only Charmander's Fire Training and “1 activity found.” `bulbasaur` showed zero rows and helpful no-match feedback. Three spaces restored all three rows and “3 activities found.” | Pass after repair |
| Keyboard Enter: no reload; input focus remains usable. | Enter submitted `charmander`; URL was unchanged, one result appeared, and focus remained in the input. | Pass after repair |
| Console through the regression sequence: no unexpected JavaScript errors. | No console errors or unhandled page errors during reload and the full sequence. | Pass after repair |
| Root landing links: exercise navigation and mini-project open; four daily links open correct pages. | Root `index.html` now has four links. Clicking them opened Day 26 — Contact Us, Day 27 — Render Array, Day 28 — Contact Directory, and Pokémon Activity Search (Day 29). The patient directory remains on the root page. | Pass: all four links opened the intended pages |
| Daily-page navigation: each exercise has a Home link to the mini-project and links to all four exercises. | A local HTML/path check confirmed every Home and exercise target exists and the shared stylesheet resolves. After deployment, Chrome showed Home and all four links on each daily page; clicking Home from Day 26 returned to the mini-project. | Pass: all live navigation targets resolve |
| Pages setting: `main` and `/(root)` are selected. | GitHub Settings → Pages showed source deployment from a branch, `main`, and `/(root)`; Save was disabled. GitHub Actions reported the Pages deployment for the navigation commit succeeded. | Pass: setting and deployment status verified |
| GitHub review: intended source/notes are pushed; verified commit is identified in README. | Reciprocal navigation is in source commit `4a3c835cbb6c64d451aa0699a73d7b292f016410`; Pages deployment for `901965ad6107d72fa6acd646a6f84742ff411c9d` succeeded. Final notes are included in the push, and local `HEAD` matches the remote branch tip. | Pass |
| Signed-out repository: root URL is public and current files are readable. | Chrome Incognito showed the repository's Public label, Sign in/Sign up controls, and files. After the navigation push, refreshing did not expose a verifiable URL; per user preference, current main files were checked through the GitHub Contents API instead. | Partial: public access seen in Incognito; latest-file browser check incomplete |

## One finding

`Day-29/index.html` had duplicate `id="status"` and `id="results"` elements, with an unnecessary empty paragraph and list. This made a strict browser selector ambiguous even though the visible search sequence worked. Removed the duplicate elements. Retesting confirmed one instance of each ID, correct initial/match/no-match/spaces-reset results, working Enter focus, and no console errors. While adding reciprocal navigation, removed a duplicate opening doctype/html/head fragment. The root page's missing exercise navigation was repaired and all four links were followed successfully. Each exercise page now also links Home to the mini-project and includes all four daily links; the live Pages site showed the navigation, and the Day 29 known-match/no-match/spaces-reset checks passed.
