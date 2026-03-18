function showLogin() {
    const loginForm = document.getElementById('loginFormContainer');
    const registerForm = document.getElementById('registerFormContainer');

    if (registerForm.style.display === 'block') {
        // Fade out the register form if it's visible
        registerForm.style.opacity = 0; // Start fade out
        setTimeout(() => {
            registerForm.style.display = 'none'; // Hide after fade out
            loginForm.style.display = 'block'; // Show login form
            loginForm.style.opacity = 1; // Fade in
        }, 500); // Wait for fade out to finish
    } else {
        // Just show login form if register isn't visible
        loginForm.style.display = 'block'; // Ensure login form is displayed
        loginForm.style.opacity = 1; // Ensure opacity is set to visible
    }

    // Ensure the login form is fully visible
    loginForm.style.transition = "opacity 0.5s";
    changeImage('css/img/machine.jpg'); // Change back to login image
    updateActiveButton('Login');
}

function showRegister() {
    const loginForm = document.getElementById('loginFormContainer');
    const registerForm = document.getElementById('registerFormContainer');
    const style = window.getComputedStyle(loginForm).display;

    if (style === 'block') {
        // Fade out the login form if it's visible
        loginForm.style.opacity = 0; // Start fade out
        setTimeout(() => {
            loginForm.style.display = 'none'; // Hide after fade out
            registerForm.style.display = 'block'; // Show register form
            registerForm.style.opacity = 1; // Fade in
        }, 500); // Wait for fade out to finish
    } else {
        // Just show register form if login isn't visible
        registerForm.style.display = 'block'; // Ensure register form is displayed
        registerForm.style.opacity = 1; // Ensure opacity is set to visible
    }

    // Ensure the register form is fully visible
    registerForm.style.transition = "opacity 0.5s";
    changeImage('css/img/launds.jpg'); // Change to registration image
    updateActiveButton('Register');
}

// Function to change image with fade effect
function changeImage(src) {
    const image = document.getElementById('dynamicImage');
    image.style.opacity = 0; // Fade out the current image
    setTimeout(() => {
        image.src = src; // Change the image source
        image.onload = () => {
            image.style.opacity = 1; // Fade in the new image once loaded
        };
    }, 500); // Delay the image change to allow fade out to complete
}

// Function to update active button state
function updateActiveButton(activeButton) {
    const buttons = document.querySelectorAll('.nav-buttons button');
    buttons.forEach(button => {
        button.classList.remove('active');
        if (button.innerText === activeButton) {
            button.classList.add('active');
        }
    });
}
