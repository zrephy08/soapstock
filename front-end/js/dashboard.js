document.getElementById("collapse-btn").addEventListener("click", function () {
    const sidebar = document.getElementById("sidebar");
    const mainContent = document.getElementById("main-content");
    const collapseBtn = document.getElementById("collapse-btn");
  
    // Toggle collapsed class on the sidebar and main content
    sidebar.classList.toggle("collapsed");
    mainContent.classList.toggle("collapsed");
    
    // Toggle collapsed state on the button (this will push the button near the sidebar when collapsed)
    collapseBtn.classList.toggle("collapsed");
});
  
  // Toggle user profile dropdown visibility
  document.getElementById("profile-btn").addEventListener("click", function () {
    const dropdown = document.querySelector('.profile-dropdown');
    dropdown.classList.toggle('show');
  });
  
  // Close the profile dropdown when clicked outside
  document.addEventListener("click", function (event) {
    const profileDropdown = document.getElementById("profile-dropdown");
    const profileBtn = document.getElementById("profile-btn");

    if (profileBtn.contains(event.target)) {
        // Toggle dropdown visibility
        profileDropdown.style.display =
            profileDropdown.style.display === "block" ? "none" : "block";
    } else if (!profileDropdown.contains(event.target)) {
        // Hide dropdown if clicked outside
        profileDropdown.style.display = "none";
    }
});

document.addEventListener('DOMContentLoaded', () => {
  const username = getCookie('username'); 
  const profileBtn = document.getElementById('profile-btn');
  if (username) {
      profileBtn.innerHTML = `${username} <span>&#9662;</span>`;
  }

  let userMenuItem = document.querySelector('li > a[href="user.html"]').parentElement;
  const role = getCookie('role');

  if(role == 'STAFF'){
    userMenuItem.style.display = 'none';
  } else {
    userMenuItem.style.display = 'block';
  }
});

document.getElementById('logout-btn').addEventListener('click', function() {

  deleteAllCookies();

  window.location.href = 'index.html';
});