$(document).ready(function () {
    function checkCookie(name) {
        const cookie = getCookie(name);
        if (cookie !== null) {
            return true; // Cookie exists
        } else {
            return false; // Cookie does not exist
        }
    }
    
    if (checkCookie('userId')) {
        
    } else {
        alert('Login to your account first.');
        window.location.href = "index.html";
    }
});