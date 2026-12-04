// Store the Pokémon activities as objects containing a title,
// topic, and estimated number of minutes.
const activities = [
  {
    title: "Pikachu's Thunder Training",
    topic: "Electric Moves",
    minutes: 20
  },
  {
    title: "Pikachu's Forest Adventure",
    topic: "Exploration",
    minutes: 30
  },
  {
    title: "Charmander's Fire Training",
    topic: "Fire Moves",
    minutes: 25
  }
];

// Select the form, input, results list, and status message
// so they can be used throughout the program.
const form = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const resultsList = document.querySelector("#results");
const statusParagraph = document.querySelector("#status");

// Search the activities array for titles that match the query.
function findActivities(items, query) {

  // Remove extra spaces and make the query lowercase
  // so searches are not affected by capitalization.
  const normalizedQuery = query.trim().toLowerCase();

  // Create a new array to store matching activities.
  const matches = [];

  // Check each activity object in the collection.
  for (const item of items) {

    // If the title contains the search text,
    // add the activity to the matches array.
    if (item.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(item);
    }
  }

  // Return the new array of matching activities.
  return matches;
}

// Display activities on the page.
function renderActivities(items) {

  // Clear any previous search results.
  resultsList.replaceChildren();

  // Show a helpful message if no matches are found.
  if (items.length === 0) {
    statusParagraph.textContent =
      "No Pokémon activities matched your search.";
    return;
  }

  // Create list content for each activity.
  for (const item of items) {

    const listItem = document.createElement("li");

    const title = document.createElement("h2");
    title.textContent = item.title;

    const topic = document.createElement("p");
    topic.textContent = `Topic: ${item.topic}`;

    const minutes = document.createElement("p");
    minutes.textContent = `Minutes: ${item.minutes}`;

    // Add all activity information to the list item.
    listItem.append(title, topic, minutes);

    // Add the completed list item to the results list.
    resultsList.append(listItem);
  }

  // Update the status message with the number of results found.
  statusParagraph.textContent =
    `${items.length} activit${items.length === 1 ? "y" : "ies"} found.`;
}

// Show all activities when the page first loads.
renderActivities(activities);

// Listen for form submissions.
form.addEventListener("submit", (event) => {

  // Prevent the page from refreshing.
  event.preventDefault();

  // Get the text currently entered in the search box.
  const query = searchInput.value;

  // Find matching activities using the search function.
  const matchingActivities = findActivities(activities, query);

  // Display the matching activities on the page.
  renderActivities(matchingActivities);
});