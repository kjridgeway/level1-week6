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

const form = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const resultsList = document.querySelector("#results");
const statusParagraph = document.querySelector("#status");

function findActivities(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const item of items) {
    if (item.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(item);
    }
  }

  return matches;
}

function renderActivities(items) {
  resultsList.replaceChildren();

  if (items.length === 0) {
    statusParagraph.textContent =
      "No Pokémon activities matched your search.";
    return;
  }

  for (const item of items) {
    const listItem = document.createElement("li");

    const title = document.createElement("h2");
    title.textContent = item.title;

    const topic = document.createElement("p");
    topic.textContent = `Topic: ${item.topic}`;

    const minutes = document.createElement("p");
    minutes.textContent = `Minutes: ${item.minutes}`;

    listItem.append(title, topic, minutes);
    resultsList.append(listItem);
  }

  statusParagraph.textContent =
    `${items.length} activit${items.length === 1 ? "y" : "ies"} found.`;
}

renderActivities(activities);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = searchInput.value;
  const matchingActivities = findActivities(activities, query);

  renderActivities(matchingActivities);
});