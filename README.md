# Assignment 2: Fictional workshop finder

**Value:** 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

This is an independent app inside the same public `level1-week6` repository as your daily exercises. Build your own fictional workshop collection, not a copy of the Community Learning Hub demo or a renamed daily exercise. The full assignment/rubric and study guides are in your Week 6 student pack.

## Patient Directory Search

- User Story: As an administrative staff member I want to locate a patient record using a patient's first name, last name, or birthdate so that I can confirm who they are to gain access to records.
- At least five observable acceptance criteria including initial display, matching, no match, reset, and keyboard use

  - Initial display: When the page loads, all three fictional patient records are displayed
  - First-name matching: Entering a patient's first name or a meaningful portion of it displays matching records
  - Last-name matching: entering a patient's last name or a meaningful portion of it displays matching records
  - Birthdate: entering a patient's birthdate displays the corresponding matching record
  - Multiple matches: Entering a search term shared by multiple patient records displays every matching record
  - No Matches: Entering information that does not match any record removes the previous results and displays a helpful no-match message
  - Reset: Submitting an empty or whitespace-only search restores all three patient records.
  - Keyboard accessibility: Pressting Enter submits the search without refreshing the page
    Repeated searches: Performing multiple searches does not duplicate records or modify the original patient collection
  - Case-insensitive matching: Searches work regardless of capitalization
- Three original fictional workshop objects: firstName, lastName, birthdate

  - **Example Collection**

    - First Name: Avery | Last Name: Bennett | Birthdate: 04/12/1988
    - First Name: Jordan | Last Name: Bennett | Birthdate: 09/23/1992
    - First Name: Morgan | Last Name: Ellis | Birthdate: 04/12/1988
- Shared property names: `title` plus at least two useful properties you choose (for example `topic` and numeric `minutes`):

  - firstName- Patient's first name
  - lastName - Patient's last name
  - birthdate - Patient's date of birth
- Planned exact queries for one match, multiple matches, and no match:

  - One Match:

    - Avery - returns Avery Bennett
    - Ellis - Returns Morgan Ellis
  - Multiple Matches:

    - Bennett - Returns Avery Bennett and Jordan Bennett
    - 04/12/1988 - Returns Avery Bennett and Morgan Ellis
  - No Match

    - Taylor - returns no records
  - Reset

    - Empty string ("") - Returns no records
    - Whitespace ("    ") - Also restores all three patient records

## Links
[Public Repository](https://github.com/kjridgeway/level1-week6)
[Live-Project](https://kjridgeway.github.io/level1-week6/)
Pages branch/folder: main/(root), verified in Settings → Pages on 12/7/2026
Daily navigation: the mini-project links to Days 26–29, and each daily page has a Home link back to the mini-project plus links to all four exercises.
Tested source-code commit hash/URL: [Mini-project and exercise navigation](https://github.com/kjridgeway/level1-week6/commit/4a3c835cbb6c64d451aa0699a73d7b292f016410)
Deployed browser/Date: Chrome, 12/7/2026; after the successful Pages deployment for `901965a`, checked the root and all four exercise pages. Day 29's `charmander`, `bulbasaur`, and spaces-reset sequence passed.
Final documentation pushed: Completed
Latest pages status/site checked: Pages deployment succeeded for commit `901965a`; live root/exercise navigation and Day 29 regression were checked in Chrome.
Remaining issues: Latest files were not rechecked in a signed-out GitHub browser; review public author-email metadata.

