// ===============================
// PORTFOLIO JAVASCRIPT
// ===============================


// Contact Form
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    // Page reload hone se rokna
    event.preventDefault();

    // Input values lena
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();


    // Empty fields check
    if (name === "" || email === "" || message === "") {

        alert("Please fill all the fields.");

        return;
    }


    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;
    }


    // Success message
    alert("Thank you, " + name + "! Your message has been submitted.");

    // Form clear
    contactForm.reset();

});


// ===============================
// SCROLL ANIMATION
// ===============================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


sections.forEach(function (section) {

    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(section);

});


// ===============================
// CURRENT YEAR
// ===============================

const footerText = document.querySelector("footer p");

if (footerText) {

    const currentYear = new Date().getFullYear();

    footerText.innerHTML =
        "© " + currentYear + " Aman. All Rights Reserved.";

}