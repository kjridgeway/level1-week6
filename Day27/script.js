// Day 27 TODO: create three fictional activity titles in an array.
// TODO: read/observe length and the first item; push a fourth title once.
// TODO: select the list and status elements.
// TODO: define renderTitles(items), clearing before a for...of loop.
// TODO: create each list item, set textContent, append it, and update the count.
// TODO: render and check a repeated render. No completed answer is supplied.



// Application Startup
console.log("Pokémon Statistics application started!");

// Pokémon Activity Array
const pokemonActivities = [
    "Pikachu's Thunder Training",
    "Eevee's Evolution Practice",
    "Bulbasaur's Garden Adventure"
];

// Add a fourth activity
pokemonActivities.push("Charmander's Fire Training");

// Array Statistics
const activityCount = pokemonActivities.length;
const firstActivity = pokemonActivities[0];

// DOM Element Selection
const pokemonList = document.querySelector("#pokemon-list");
const pokemonStats = document.querySelector("#pokemon-stats");

// Render Pokémon Activities
function renderTitles(items) {

    // Clear the existing list
    pokemonList.replaceChildren();

    // Loop through each activity
    for (const activity of items) {

        // Create a new list item
        const listItem = document.createElement("li");

        // Add the activity title
        listItem.textContent = activity;

        // Append the list item
        pokemonList.append(listItem);
    }

    // Update the visible count
    pokemonStats.textContent = "Total Activities: " + items.length;
}

// Render Tests
renderTitles(pokemonActivities);

// Second render: deliberate duplicate test
renderTitles(pokemonActivities);

// Recorded Console Observations
console.log("Total Activities:", activityCount);
console.log("First Activity (Index 0):", firstActivity);
