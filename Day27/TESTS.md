# Day 27: test record

**Browser/version:** Opera/Chrome

**Date:** 12/2/2026

**Page/path tested:** Day27/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                        | Actual observation                                             | Result / repair / retest |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------ |
| Before push: array has exactly three own fictional title strings.                         | Three titles present before .push( ).                         | Pass                     |
| Index `0`: first title and starting length are observed and recorded.                   | Length 3; first title: Pickachu's Thunder Training             | Pass                     |
| After one push: source array has four titles; observed length is four.                    | Charmander's Fire Training added; length is 4                  | Pass                     |
| Initial render: four rows match the array titles and count.                               | All four titles displayed; count shows 4                       | Pass                     |
| Call renderTitles again with same array: still four rows, no duplicates or source growth. | Four rows remain; no duplicates appeared                       | Pass                     |
| 320 px and 1280 px: readable list/status without horizontal scrolling.                    | Verify both screen widths; confirm all content remains visible | Pass                     |
| Console through load/repeat render: no unexpected JavaScript errors.                      | Startup and statistics messages appear; no unexpected errors   | Pass                     |

## One finding

No issues were identified during testing. The repeat-render test gave me confidence that .replaceChildren() clears the previous list before adding the four titles again, preventing duplicates. The list remained at four items, matching the source array. Responsive layout testing at 320px and 1280px confirmed that the content remained readable without horizontal scrolling. Console testing confirmed there were no unexpected JavaScript errors. No repairs were needed.
