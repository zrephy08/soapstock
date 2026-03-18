function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000)); 
    const expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/"; 
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';'); 
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i].trim(); 
        if (c.indexOf(nameEQ) === 0) {
            return c.substring(nameEQ.length, c.length); 
        }
    }
    return null; 
}

function deleteCookie(name) {
    setCookie(name, "", -1); 
}

function deleteAllCookies() {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
        const cookieName = cookie.split('=')[0].trim();
        document.cookie = cookieName + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    }
  }