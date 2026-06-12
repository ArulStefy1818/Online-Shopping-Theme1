document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.querySelector(".contact-form");

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = contactForm.querySelector('input[type="text"]').value.trim();
        const email = contactForm.querySelector('input[type="email"]').value.trim();
        const subject = contactForm.querySelectorAll('input[type="text"]')[1].value.trim();
        const message = contactForm.querySelector("textarea").value.trim();

        const namePattern = /^[A-Za-z ]+$/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const subjectPattern = /^[A-Za-z ]+$/;

        /* Name Validation */
        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        if (!namePattern.test(name)) {
            alert("Name should contain only alphabets.");
            return;
        }

        /* Email Validation */
        if (email === "") {
            alert("Please enter your email.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        /* Subject Validation */
        if (subject === "") {
            alert("Please enter subject.");
            return;
        }

        if (!subjectPattern.test(subject)) {
            alert("Subject should contain only characters.");
            return;
        }

        /* Message Validation */
        if (message === "") {
            alert("Please enter your message.");
            return;
        }

        /* Success Message */
        alert("Message sent successfully!");

        /* Clear Form */
        contactForm.reset();

        /* Redirect After 1 Second */
        setTimeout(() => {
            window.location.href = "404.html";
        }, 1000);

    });

});