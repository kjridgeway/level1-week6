# Day 26: test record

**Browser/version:** Chrome, Opera

**Date:** 12/1/2026

**Page/path tested:** Day-26/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation                                                                                    | Result / repair / retest                                                      |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Initial page: visible input label and instructions; no unexpected error.               | Tested: No unexpected errors. Visual input label and instructions                                     | Input label and instructions displayed correctly. No unexpected errors.       |
| Submit empty input: helpful feedback, no page reload.                                  | Submitted empty input. Helpful feedback to fill out form entry. No page reload.                       | Helpful validation message displayed. Page did not reload.                    |
| Submit only spaces: helpful feedback, no page reload.                                  | States please fill out this field and no page reload.                                                 | Validation message displayed. Page did not reload.                            |
| Submit `Sky`: greeting uses `Sky` without surrounding spaces.                      | Greeting will use Sky with no surrounding spaces.                                                     | Expected greeting displayed using trimmed input                               |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation.                   | No html interpretation, literal text appears                                                          | Input displayed as literal text. No HTML interpretation.                      |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable.    | Focus is visible; Enter in the input submits and the input stays usable.                              | Focus was visible. Enter submitted the form. Input remained usable.           |
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | Tested at 1280 and 320px. Content was readable and controls were usable without horizontal scrolling. | Content remained readable. Controls were usable without horizontal scrolling. |
| Console through load/submissions: no unexpected JavaScript errors.                     | No unexpected JavaScript Errors. Console loads Day 26: Form Handling                                  | No unexpected javascript errors during loading or submissions                 |

| `<span></span>` | Expected greeting displayed using trimmed input. |
| ----------------- | ------------------------------------------------ |

| `<span></span>` | Expected greeting displayed using trimmed input. |
| ----------------- | ------------------------------------------------ |

## One finding

I did not have issues while doing my testing. All checks I performed produced expected results. No errors or unexpected errors were observed. The checks for form validation, page behavior, HTML handling, keyboard interaction, responsive layout, and JavaScript errors provided confidence that the functionality was working as expected.
