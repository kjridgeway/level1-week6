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
- Actual failure/repair/retest: `Day-29/index.html` contained duplicate `status` and `results` IDs, including redundant empty elements. A strict browser locator could not uniquely target the status. Removed the duplicate paragraph and list; reran the sequence. Each ID now occurs once and the checks pass.
- Root and exercise navigation checks: Root `index.html` opens the patient directory, but contains no links. The root README has repository/live-site links, but no exercise-navigation link or four daily exercise links. The four expected exercise folders exist (`Day-26`, `Day27`, `Day-28`, `Day-29`), but there were no root links to follow. Navigation remains an issue.
- Pages branch/folder selected: Not independently verified in Settings → Pages. The root README previously stated `main/(root)`. The live Pages URL loaded the patient directory, but that does not confirm the selected setting.
- Commands or GitHub UI used to inspect/commit/push: `git status --short`, `git diff`, `git diff --check`, `git ls-remote origin refs/heads/main`, `git add Day-29/index.html`, `git commit`, and `git push origin main`; used GitHub's repository contents/commit API to inspect remote source. Settings → Pages and Moodle were not accessed.
- Remote source commit hash/URL actually verified: [2773192aefcb40812cb4f797646d68c841235daa](https://github.com/kjridgeway/level1-week6/commit/2773192aefcb40812cb4f797646d68c841235daa).
- What confirms the GitHub files match your intended saved work? At source review, `git rev-parse HEAD` and `git ls-remote` both returned `2773192aefcb40812cb4f797646d68c841235daa`. The local `Day-29/index.html` blob hash matched the GitHub Contents API file SHA, and the remote file showed one status paragraph and one results list.
- Signed-out public repository check: GitHub's contents API returned the repository files. A signed-out/private browser-window check was not completed; the integrated browser could not load `github.com`.
- Privacy review: No credentials or real patient records were found in the reviewed source/docs. GitHub commit metadata exposes an author email; confirm that public exposure is intended.
- Remaining issue/next step: Add/restore root exercise navigation and its four working links; verify Settings → Pages and the repository in a signed-out window. The live Pages site itself responded.

## Ready for review

- [X] Existing Day 29 app has been retested and findings recorded honestly.
- [X] No duplicate Day 30 HTML/JavaScript app was made.
- [X] Root navigation and public/current repository checks are documented.
- [X] [TESTS.md](TESTS.md) is complete and the notes are visibly pushed.

[Back to root README](../README.md). Mini-project local/deployed test results belong in `mini-project/TESTS.md` and earn their own Assignment 2 credit.
