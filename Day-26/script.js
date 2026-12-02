// Day 26 TODO: select the form, input, and feedback element.
// TODO: register a submit listener on the form, not only a click listener.
// TODO: prevent default submission; read and trim the current input value.
// TODO: give useful blank/whitespace feedback or a fictional greeting.
// TODO: use textContent for the visible result. No completed answer is supplied.



console.log("Day 26: Form Handling");

// Select the HTML elements
const form = document.getElementById("contact-form");
const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");
const contactMessage = document.getElementById("contact-message");

// Listen for form submission
form.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get and trim the name values
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();

    // Check whether both name fields are empty
    if (firstName === "" && lastName === "") {

        contactMessage.textContent =
            "Please enter your first name, last name, or both.";

    } else {

        // Combine the names
        const fullName = `${firstName} ${lastName}`.trim();

        // Display the greeting
        contactMessage.textContent =
            `Hello, ${fullName}! Thank you for reaching out.`;

    }

});
