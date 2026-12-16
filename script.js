
// Mini-project TODO: create your OWN three-object fictional workshop collection.
// TODO: define a reusable function returning a NEW array of normalized title matches.
// TODO: use for...of and push; preserve the original data; blank means all.
// TODO: define a separate renderer that clears rows and uses safe DOM creation/textContent.
// TODO: render all initially and connect the form submit event without reloading.
// TODO: update accurate polite status/no-match feedback; keep keyboard focus usable.
// This is an incomplete scaffold, not an instructor answer.

// Mini Project: Patient Directory Search

//Data for patients in the directory. Each patient is represented as an object with three properties: firstName, lastName, and birthdate. 
// The collection is stored in an array called patients.
const patients = [
  {
    firstName: "Avery",
    lastName: "Bennett",
    birthdate: "04/12/1988"
  },
  {
    firstName: "Jordan",
    lastName: "Bennett",
    birthdate: "09/23/1992"
  },
  {
    firstName: "Morgan",
    lastName: "Ellis",
    birthdate: "04/12/1988"
  }
];


// 2. Select the HTML elements needed for the application.
// These elements allow JavaScript to interact with the page.

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#patientSearch");
const resultsContainer = document.querySelector("#results");
const statusMessage = document.querySelector("#status");

console.log("Patient directory search script loaded successfully.");


// SEARCH FUNCTION
// This function accepts a collection and a search query.
// It returns a NEW array containing matching patients.
// The original patients collection is never modified.

function findPatients(items, query) {

  // Remove leading and trailing whitespace from the search input.
  const trimmedQuery = query.trim();

  // Convert the trimmed search input to lowercase.
  // This makes the search ignore capitalization.
  const normalizedQuery = trimmedQuery.toLowerCase();

  // Create a new array to store matching patients.
  const results = [];

  // Examine each patient in the original collection.
  for (const patient of items) {

    // Normalize each patient property for comparison.
    const firstName = patient.firstName.toLowerCase();
    const lastName = patient.lastName.toLowerCase();
    const birthdate = patient.birthdate.toLowerCase();

    // Combine the first and last names to support full-name searches.
    const fullName = `${firstName} ${lastName}`;

    // Include the patient if the query matches any property.
    // An empty query returns every patient.
    // || means "or" in this context, so if any of the conditions are true, the patient is included in the results.
    // && means "and" in this context, so if all of the conditions are true, the patient is included in the results.
    if (
      normalizedQuery === "" ||
      firstName.includes(normalizedQuery) ||
      lastName.includes(normalizedQuery) ||
      fullName.includes(normalizedQuery) ||
      birthdate.includes(normalizedQuery)
    ) {
      results.push(patient); //TO PRESERVE THE ORIGINAL PATIENT RECORDS, WE PUSH THE MATCHING PATIENT INTO THE NEW RESULTS ARRAY.
    }
  }

  // Return the new array without changing the original collection.
  return results;
}


// 4. RENDER FUNCTION
// This function receives the collection to display.
// It clears previous results before creating new patient records.

function renderPatients(items) {

  // Remove previously displayed patient records.
  resultsContainer.replaceChildren();

  // Loop through the supplied patient collection.
  for (const patient of items) {

    // Create a container for the individual patient.
    const patientCard = document.createElement("article");

    // Create an element for the patient's full name.
    const patientName = document.createElement("h2");

    // Create an element for the patient's birthdate.
    const patientBirthdate = document.createElement("p");

    // Set visible text safely using textContent.
    patientName.textContent =
      `${patient.firstName} ${patient.lastName}`;

    patientBirthdate.textContent =
      `Birthdate: ${patient.birthdate}`;

    // Add the name and birthdate to the patient card.
    patientCard.append(patientName);
    patientCard.append(patientBirthdate);

    // Add the completed patient card to the results container.
    resultsContainer.append(patientCard);
  }

  //STATUS MESSAGES
  // Update the visible status with the current result count.
  const patientCount = items.length;

  if (patientCount === 0) {
    statusMessage.textContent =
      "No matching patients found. Try another search.";
  } else if (patientCount === 1) {
    statusMessage.textContent = "1 patient found.";
  } else {
    statusMessage.textContent =
      `${patientCount} patients found.`;
  }
}


// 5. FORM SUBMISSION
// This allows the search to work with both the submit button
// and the Enter key.
// I did it this way to prevent the browser from refreshing the page when the form is submitted
// and to keep the search input available for another search.
// The event listener is attached to the form element, not the button.
// The event listener is triggered when the form is submitted, either by clicking the button or pressing Enter.
// Event listener to the form
searchForm.addEventListener("submit", handleSearchSubmit);

// Handle form submission
function handleSearchSubmit(event) {

  // Prevent the browser from refreshing the page.
  event.preventDefault();

  // Read the current search input.
  const searchQuery = searchInput.value;

  // Find matching patients using the original collection.
  const matchingPatients = findPatients(patients, searchQuery);

  // Display the matching patients.
  renderPatients(matchingPatients);

  // Keep the search input available for another search.
  searchInput.focus();
}


// 6. Display all three fictional patients when the page loads.
// The original collection is passed directly to the renderer.

renderPatients(patients);

// Test the search function.
const testResults = findPatients(patients, "  Avery Bennett  ");

// Check whether a new array was returned.
console.log(
  "New array returned:",
  testResults !== patients
);

console.log(
  "Original collection unchanged:",
  patients.length === 3
);