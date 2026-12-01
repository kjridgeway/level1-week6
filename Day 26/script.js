//DOM Elements//

const form= document.getElementById('inquiry-form');
const statusMessage= document.getElementById('form-status');
const submitBtn= document.getElementById('submit-btn');
const responseMessage = document.querySelector("#response-message");

//Event Listeners//
form.addEventListener('submit', function(event){
    event.preventDefault();

    //Get the text typed into each input//
    const name= document.getElementById('name').value;
    const email= document.getElementById('email').value;
    const message= document.getElementById('message').value;

    //show conformation message//
    responseMessage.textContent= 'Thank you for your inquiry, ' + name + '! We will get back to you as soon as possible.';

    //clear the form//
    form.reset();
});