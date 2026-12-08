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
| Root landing links: exercise navigation and mini-project open; four daily links open correct pages. | Root `index.html` opened the patient directory and exposed no links. The root README did not contain exercise-navigation or four daily links, so there were no provided links to follow. | Fail: root navigation is missing; four links were not available to test |
| GitHub review: intended source/notes are pushed; verified commit is identified in README. | Source fix `2773192aefcb40812cb4f797646d68c841235daa` and the Day 30 notes/root README commit `2e11d017771ec85b3587412aaa5d7e7d475201ce` were pushed. GitHub returned the Day 30 and root README files with content hashes matching local files. | Pass: source and notes pushed and checked |
| Signed-out repository: root URL is public and current files are readable. | GitHub Contents API returned the repository files. A signed-out/private browser check was not performed; integrated browser could not load `github.com`. | Incomplete: signed-out browser check remains |

## One finding

`Day-29/index.html` had duplicate `id="status"` and `id="results"` elements, with an unnecessary empty paragraph and list. This made a strict browser selector ambiguous even though the visible search sequence worked. Removed the duplicate elements. Retesting confirmed one instance of each ID, correct initial/match/no-match/spaces-reset results, working Enter focus, and no console errors.
