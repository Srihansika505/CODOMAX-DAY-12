// ==============================
// NAVIGATION SMOOTH SCROLL
// ==============================

const navLinks =
    document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ==============================
// SCROLL TO TOP BUTTON
// ==============================

const scrollTopBtn =
    document.getElementById("scrollTopBtn");


window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        scrollTopBtn.style.display = "block";

    } else {

        scrollTopBtn.style.display = "none";

    }

});


scrollTopBtn.addEventListener(
    "click",
    function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


// ==============================
// CONTACT FORM
// ==============================

const contactForm =
    document.getElementById("contactForm");

const successMessage =
    document.getElementById("successMessage");


contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name")
            .value.trim();

        const email =
            document.getElementById("email")
            .value.trim();

        const message =
            document.getElementById("message")
            .value.trim();


        if (
            name === "" ||
            email === "" ||
            message === ""
        ) {

            successMessage.textContent =
                "Please fill in all fields.";

            successMessage.style.color = "red";

            return;
        }


        successMessage.textContent =
            "Message sent successfully!";

        successMessage.style.color = "green";

        contactForm.reset();

    }
);