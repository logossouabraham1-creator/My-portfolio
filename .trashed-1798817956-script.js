/* =================================
   1. WELCOME MESSAGE
================================= */

console.log("Welcome to Logossou Abraham's Portfolio!");

/* =================================
   2. NAVIGATION INTERACTION
================================= */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigation clicked: " + link.textContent);

    });

});

/* =================================
   3. PROJECT SECTION
================================= */

const projectSection = document.querySelector("#projects");

if (projectSection) {

    console.log("Projects section successfully loaded.");

}

/* =================================
   4. CONTACT SECTION
================================= */

const contactSection = document.querySelector("#contact");

if (contactSection) {

    console.log("Contact section successfully loaded.");

}

/* =================================
   5. AUTOMATIC FOOTER YEAR
================================= */

const currentYear = document.querySelector("#current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}

/* =================================
   6. PAGE LOAD MESSAGE
================================= */

window.addEventListener("load", function() {

    console.log("Logossou Abraham's portfolio loaded successfully!");

});
