const form = document.getElementById('form');
const password1El = document.getElementById('password1');
const password2El = document.getElementById('password2');
const messageContainer = document.getElementById('message-container');
const validMessage = document.getElementById('valid-message');


let isValid = false; 
let passwordsMatch = false; 

function storeFormData() {
    const user = {
        fullName: form.name.value,
        phone: form.phone.value,
        email: form.email.value,
        website: form.website.value,
        password: password2El.value
    };
    console.log(user);
}

function setMessage(text, color, borderColor = "red") {
    validMessage.textContent = text;
    validMessage.style.color = color;
    messageContainer.style.borderColor = borderColor;
}

function validateForm() {
    const inputs = [...form.querySelectorAll('input')];

    isValid = form.checkValidity(); 
    passwordsMatch = password1El.value === password2El.value;

    // Reset all input styles
    inputs.forEach(input => input.classList.remove('input-success', 'input-error'));

    // If native HTML validation fails, we stop here (as the commented block suggests)
    if (!isValid) {
        setMessage("Please fill all fields.", "red");
        return false;
    }
    
    // Check for password mismatch (Custom logic runs only if HTML validity passed)
    if (!passwordsMatch) {
        setMessage("Make sure passwords match", "red");
        password1El.classList.add('input-error');
        password2El.classList.add('input-error');
        return false;
    }

    // Success case
    password1El.classList.add('input-success');
    password2El.classList.add('input-success');
    setMessage("Registration successful!", "var(--general-color)", "var(--primary-color)");
    
    return true; 
}

// Event listener for the form (not using listener for the button since it's type is submit)
form.addEventListener('submit', function (e) {
    e.preventDefault();
    
    // Run validation
    const success = validateForm(); 
    
    // Check the result of validation and store data if successful
    if (success) {
        storeFormData();
        // Reseat form if successful
        form.reset();
    }
});