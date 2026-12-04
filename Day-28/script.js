
// SECTION 1: Create your contact array.

const contacts = [
    {
        title: "Kelli Ridgeway",
        topic: "Customer Experience",
        minutes: 15
    },
    {
        title: "Morgan Ellis",
        topic: "Technical Support",
        minutes: 30
    },
    {
        title: "Jamie Parker",
        topic: "General Inquiries",
        minutes: 10
    }
];


// SECTION 2: Select your HTML elements.

const activityList = document.querySelector("#activity-list");
const activityStatus = document.querySelector("#activity-status");


// SECTION 3: Read your object properties.

console.log("Hello, World!");
console.log(contacts[0]);
console.log(contacts[0].title);
console.log(contacts[0].topic);
console.log(contacts[0].minutes);


// SECTION 4: Define your rendering function.

function renderActivities(items) {

    activityList.replaceChildren();

    for (const contact of items) {

        const listItem = document.createElement("li");

        listItem.textContent = `Name: ${contact.title} | Department: ${contact.topic} | Response Time: ${contact.minutes} minutes`;

        activityList.append(listItem);
    }

    activityStatus.textContent = `Showing ${items.length} contacts.`;

}


// SECTION 5: Display your contacts.

renderActivities(contacts);


