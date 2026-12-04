# Day 28: test record

**Browser/version:** Opera GX

**Date:** 12/3/2026

**Page/path tested:** /day-28/index.html/ ([github.com/kjridgeway/level1-week6/tree/065b57d9b407aa250ac824bdf1049911c8cdc8c8/Day-28](https://github.com/kjridgeway/level1-week6/tree/065b57d9b407aa250ac824bdf1049911c8cdc8c8/Day-28))

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation                                                                                                                                      | Result / repair / retest |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Object inspection: three records use title/topic strings and numeric minutes.          | I observed 3 records, using title/topic strings and numeric minutes                                                                                     | Pass                     |
| Initial display: exactly three rows, each with title, topic, and labeled duration.     | I observed 3 rows each with title, topic, and labeled duration                                                                                          | Pass                     |
| Property read: index `0` object and its `.title` value are distinguished in notes. | contacts[0] displayed the complete first contact object including title, topic, and minutes. contacts[0].title returned only the string "kelli Ridgeway | Pass                     |
| Repeat render: still three rows, no stale/duplicate rows.                              | After running renderActivities(contacts) again, the directory still displayed exactly three contact rows.                                               | Pass                     |
| Render empty array: zero rows and an accurate zero status.                             | renderActivities[0] rendered empty array                                                                                                                | Pass                     |
| Restore full array: initial three rows return.                                         | After running renderActivities(contacts) again, all three rows reappeared with all data and showing 3 contacts.                                         | Pass                     |
| 320 px and 1280 px: all properties readable without horizontal scrolling.              | 320 and 1280 px all properties readable without horizontal scrolling                                                                                    | Pass                     |
| Console through normal/empty/repeat checks: no unexpected JavaScript errors.           | No unexpected JavaScript errors                                                                                                                         | Pass                     |

## One finding

No issues were found during testing. The JavaScript Console showed no unexpected errors while checking the contact objects, initial rendering, repeated rendering, empty-array rendering, and restoration of the original contacts. The repeat-render test confirmed that duplicate rows were not created, and the empty-array test confirmed that existing rows were removed and the status updated to zero. The original three contacts were successfully restored afterward. No repairs were necessary.
