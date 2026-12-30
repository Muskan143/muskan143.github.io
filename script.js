
// Get HTML elements
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");


// MOBILE NAVBAR TOGGLE

menuBtn.addEventListener("click", function () {

    // Show or hide mobile menu
    mobileMenu.classList.toggle("hidden");

    // Check menu status
    const isOpen = !mobileMenu.classList.contains("hidden");

    // Change icon
    if (isOpen) {

        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

    // Update accessibility status
    menuBtn.setAttribute("aria-expanded", isOpen);

});


// CLOSE MENU AFTER CLICKING A LINK

const menuLinks = mobileMenu.querySelectorAll("a");

menuLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mobileMenu.classList.add("hidden");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// AUTOMATIC CURRENT YEAR

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();
