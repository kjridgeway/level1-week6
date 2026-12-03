
// DOM Elements //

const form = document.getElementById('inquiry-form');
const statusMessage = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

// Functions //
function getWelcomeMessage(nickname) {
    return 'Welcome to our website! Please fill out the form below to get in touch with us, ' + nickname + '!';
}

console.log("Welcome message function is ready to use.");
// The event attribute is passed on by default //
function handleWelcomeSubmit(event) {
    //by default all forms they perform an action
    event.preventDefault();
    const nickname = nicknameInput.value.trim();

    if (nickname === "") {
        wecomeMessage.textContent = "Please enter a nickname.";
    return;
    }
}

// Event Listeners //

form.addEventListener('submit', function(event) {
    event.preventDefault();

    // Get the text typed into each input //
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Show confirmation message //
    statusMessage.textContent =
        'Thank you for your inquiry, ' + name +
        '! We will get back to you as soon as possible.';

    // Clear the form //
    form.reset();
});
