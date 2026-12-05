
// Display a welcome message in the browser console
console.log("Welcome to Sanika Jitkar's Portfolio!");

// Update footer year automatically
const footerYear = document.getElementById("year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

// Mobile navigation toggle (if the menu button exists)
const menuButton = document.getElementById("menu-button");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("active");
    });
}
