# Day 30: Regression and repository review

**Class:** Friday, December 4, 2026.

**Value:** Up to 1 point within Assignment 1's 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

Today's source under review is **`Day-29/`** in this repository. Do not create another app in Day 30. Open [the existing Day 29 page](../Day-29/index.html) in a browser. Day 30 has only this README and [TESTS.md](TESTS.md).

## Work step by step

1. Review Day 29's original requirements and last observations. Run initial-all, known-match, no-match, spaces-reset, Enter, and Console checks again. Record actual observations in Day 30's test table.
2. If a failure occurs, explain the symptom, identify the responsible Day 29 file, repair that file, and rerun affected checks. If no failure occurs, say so honestly; explain one plausible regression and a check that would catch it rather than inventing a failure.
3. Open root `index.html` and verify its links reach the exercise navigation and mini-project. Check the four exercise links. Keep the provided navigation working.
4. For the shared repository's Pages setup, select `main` and `/ (root)` in your own GitHub repository's Settings → Pages. Record the actual branch/folder. Assignment 2 assesses the deployed mini-project itself; Day 30's point concerns regression and repository workflow, not a second deployment grade.
5. Inspect `git status` and `git diff`. Look for unintended files and private information. Commit intended changes and push. Open GitHub and compare its latest code with your saved/committed files. Record the commit hash or URL you actually checked. A local commit without a push is not enough.
6. Open your root repository URL in a signed-out/private browser window. Verify public read access and current files. Complete the root README links and repository/live URL fields. Record what remains, or “no known remaining issue.”
7. Commit/push the completed notes and check them on GitHub. No fixed number of commits is required. Submit the root repository URL to Moodle Assignment 1; separately submit that same URL to Assignment 2 when its folder is ready.

## Your review notes

- Browser/date and exact Day 29 file or preview path: VS Code integrated browser, Chromium 150.0.7871.250, December 7, 2026; local `Day-29/index.html`.
- Regression sequence and actual result summary: Initial load showed the three expected activities and count. `charmander` showed only Charmander's Fire Training; `bulbasaur` cleared the row and showed no-match feedback; spaces-only input restored all three. Enter submitted without changing the URL and retained input focus. No console errors or page errors occurred.
- Actual failure/repair/retest: `Day-29/index.html` contained duplicate `status` and `results` IDs, including redundant empty elements. A strict browser locator could not uniquely target the status. Removed the duplicate paragraph and list; reran the sequence. Each ID now occurs once and the checks pass. While adding reciprocal navigation, also removed a duplicated opening doctype/html/head fragment; the current file has one doctype.
- Root and exercise navigation checks: The mini-project has links to `Day-26/index.html`, `Day27/index.html`, `Day-28/index.html`, and `Day-29/index.html`; each exercise page has a Home link back to the root mini-project and links to all four exercises. The existing root links were clicked locally; a path check confirmed every exercise/Home target and shared stylesheet exists. After deployment, Chrome showed the Home and all four links on each exercise page; clicking Home returned to the root mini-project. The root patient directory remains available at `/`.
- Pages branch/folder selected: Verified in GitHub Settings → Pages: `main` and `/(root)` were selected, with Save disabled. GitHub Actions reported the Pages deployment for final commit `901965ad6107d72fa6acd646a6f84742ff411c9d` succeeded.
- Commands or GitHub UI used to inspect/commit/push: `git status --short`, `git diff`, `git diff --check`, `git ls-remote origin refs/heads/main`, `git add`, `git commit`, and `git push origin main`; used GitHub Settings → Pages, GitHub's repository contents/commit API, Actions run status, and Chrome on the live Pages site. The signed-out Incognito repository page showed Public and Sign in/Sign up. Its refresh did not provide a verifiable URL; at the user's direction, checked the then-current source via the GitHub contents API instead. The docs commit [26482341f271b255f73d58de1368865c0d50335b](https://github.com/kjridgeway/level1-week6/commit/26482341f271b255f73d58de1368865c0d50335b) was retrieved with matching content hashes. Reciprocal navigation is in source commit `4a3c835cbb6c64d451aa0699a73d7b292f016410`; final local `HEAD` matched remote `main` after push. Moodle was not accessed.
- Remote source commit hash/URL actually verified: [85126be94726308db27c159133a3ebccb30ac4cf](https://github.com/kjridgeway/level1-week6/commit/85126be94726308db27c159133a3ebccb30ac4cf).
- What confirms the GitHub files match your intended saved work? At the source-review checkpoint before the follow-up notes commit, `git rev-parse HEAD` and `git ls-remote` both returned `85126be94726308db27c159133a3ebccb30ac4cf`. The GitHub Contents API returned the root `index.html` and `style.css` from that commit; their file hashes matched the local `git hash-object` results.
- Signed-out public repository check: In Chrome Incognito, GitHub displayed the repository's Public label, Sign in/Sign up controls, and repository files. After pushing the navigation change, a refresh did not expose a verifiable URL. Per the user's choice, verified the latest main files through the GitHub Contents API; the signed-out browser check of that latest commit remains incomplete.
- Privacy review: No credentials or real patient records were found in the reviewed source/docs. GitHub commit metadata exposes an author email; confirm that public exposure is intended.
- Remaining issue/next step: The latest repository files were not confirmed in the Incognito browser after its refresh issue; the signed-out repository check remains incomplete. The live Pages deployment and navigation were checked in Chrome. The public author-email metadata still merits review.

## Ready for review

- [X] Existing Day 29 app has been retested and findings recorded honestly.
- [X] No duplicate Day 30 HTML/JavaScript app was made.
- [X] Root navigation and public/current repository checks are documented.
- [X] [TESTS.md](TESTS.md) is complete and the notes are visibly pushed.

[Back to root README](../README.md). Mini-project local/deployed test results belong in `mini-project/TESTS.md` and earn their own Assignment 2 credit.
