
// ==============================
// ALOK PORTFOLIO - JAVASCRIPT
// ==============================


// 1. MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// 2. CLOSE MENU AFTER CLICK

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


// 3. SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll(".reveal").forEach(function (element) {

    observer.observe(element);

});


// 4. ACTIVE NAVIGATION

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active-link");

        }

    });

});


// 5. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    if (name === "" || email === "" ||
        subject === "" || message === "") {

        alert("Please fill all the fields.");

        return;

    }


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;

    }


    // Replace with your actual email address

    const receiver = "your@email.com";

    const body =
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Message: " + message;


    const mailLink =
        "mailto:" + receiver +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);


    window.location.href = mailLink;

});


// 6. PROFILE IMAGE CHECK

const profileImage = document.getElementById("profileImage");

if (profileImage) {

    profileImage.addEventListener("error", function () {

        this.style.display = "none";

    });

}


// 7. CURRENT YEAR IN FOOTER

const footerYear = document.querySelector("footer p:last-child");

if (footerYear) {

    footerYear.innerHTML =
        "© " + new Date().getFullYear() +
        " All Rights Reserved.";

}


// 8. PAGE LOADED

console.log("Alok Kumar Portfolio Loaded Successfully!");
