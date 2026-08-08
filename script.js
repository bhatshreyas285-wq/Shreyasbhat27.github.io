// Mobile navigation menu
function toggleMenu() {
    const menu = document.querySelector(".nav-links");

    menu.classList.toggle("show");
}


// Hire Me button
function showMessage() {
    alert("Thank you for your interest! Please contact me.");
}


// Close mobile menu after clicking a link
const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        document.querySelector(".nav-links")
            .classList.remove("show");

    });

});
