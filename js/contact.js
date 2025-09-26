document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        if (name.value.trim() === "") {
            alert("Please enter your name.");
            name.focus();
            event.preventDefault();
            return;
        }

        if (email.value.trim() === "") {
            alert("Please enter your email.");
            email.focus();
            event.preventDefault();
            return;
        }

        if (!isValidEmail(email.value)) {
            alert("Please enter a valid email address.");
            email.focus();
            event.preventDefault();
            return;
        }

        if (message.value.trim() === "") {
            alert("Please enter your message.");
            message.focus();
            event.preventDefault();
            return;
        }
    });

    function isValidEmail(email) {
        const pattern = /^[^ @]+@[^ @]+\.[^ @]+$/;
        return pattern.test(email);
    }
});
