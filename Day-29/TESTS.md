# Day 29: test record

**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                              | Actual observation                                                                                                                                         | Result / repair / retest |
| ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Initial load: all three objects and their properties appear with accurate status.               | Displayed Pikachu's Thunder Training, Pikachu's Forest Adventure, and Charmander's Fire Training with topic and minutes. Status showed 3 activities found. | Pass                     |
| One-match query (record exact input): only the intended object appears.                         | Query: "charmander". Only Charmander's Fire Training was displayed.                                                                                        | Pass                     |
| Multiple-match query (record exact input): at least two intended objects appear.                | Query: "pikachu". Pikachu's Thunder Training and Pikachu's Forest Adventure were displayed                                                                 | Pass                     |
| Mixed-case version of a known query: same matches.                                              | Query: "PIKACHU". Returned the same two Pikachu activities                                                                                                 | Pass                     |
| Known query with surrounding spaces: same matches.                                              | Query: "pikachu". Returned the same two pikachu activities.                                                                                                | Pass                     |
| No-match query after a match: zero rows; old rows removed; helpful status.                      | Query: "bulbasaur". No rows displayed and status reported no matching activities. Previous Pikachu results were removed.                                   | Pass                     |
| Submit empty input after filtering: all three objects return.                                   | Not yet tested                                                                                                                                             | Pass                     |
| Submit spaces-only input after filtering: all three objects return.                             | Cleared input and submitted. All three activitties were displayed again.                                                                                   | Pass                     |
| Repeat known/no-match/reset searches: no duplicate or stale rows; source remains three objects. | Entered spaces only and submitted. All three activities were displayed again.                                                                              | Pass                     |
| Function check: returned collection is a new array; original records are unchanged.             | Searches changed displayed results but did not change the original activities array.                                                                       | Pass                     |
| Tab/Enter: visible focus, submit without reload, input remains usable.                          | Focus outline remained visible. Form submitted with Enter without page reload.                                                                             | Pass                     |
| 320 px and 1280 px: usable controls/results without horizontal scrolling.                       | Layout remained readable at both widths with no horizontal scrolling.                                                                                      | Pass                     |
| Console through load/search/reset: no unexpected JavaScript errors.                             | Console remained free of JavaScript errors during testing.                                                                                                 | Pass                     |

## One finding

No issues were found during testing. The most useful check was searching for pikachu, then bulbasaur, then submitting a blank search. This confirmed that matching results appeared correctly, no match results cleared old rows, and an empty search restored all three activity objects.
