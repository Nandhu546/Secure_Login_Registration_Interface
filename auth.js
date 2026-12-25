// COMMON VALIDATION HELPERS

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(input, errorId, message) {

    const errorElement = document.getElementById(errorId);

    errorElement.textContent = message;

    input.classList.toggle("invalid", message !== "");

    input.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
    );

}

function validateEmail(input, errorId) {

    let message = "";

    if (input.value.trim() === "") {
        message = "Email address is required.";
    } else if (!emailPattern.test(input.value.trim())) {
        message = "Please enter a valid email address.";
    }

    setError(input, errorId, message);

    return message === "";

}

function validatePassword(input, errorId) {

    let message = "";

    if (input.value === "") {
        message = "Password is required.";
    } else if (input.value.length < 8) {
        message = "Password must contain at least 8 characters.";
    }

    setError(input, errorId, message);

    return message === "";

}

function setFormMessage(element, message, type) {

    element.textContent = message;
    element.className = "form-message " + type;

}

// LOGIN FORM

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");
    const message = document.getElementById("loginMessage");

    email.addEventListener("input", function () {
        validateEmail(email, "loginEmailError");
    });

    password.addEventListener("input", function () {
        validatePassword(password, "loginPasswordError");
    });

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailValid = validateEmail(email, "loginEmailError");

        const passwordValid = validatePassword(
            password,
            "loginPasswordError"
        );

        if (emailValid && passwordValid) {

            setFormMessage(
                message,
                "Login form validated. This is a front-end demo only.",
                "success"
            );

        } else {

            setFormMessage(
                message,
                "Please correct the highlighted fields.",
                "error-text"
            );

        }

    });

}

// REGISTRATION FORM

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    const name = document.getElementById("fullName");
    const email = document.getElementById("registerEmail");
    const password = document.getElementById("registerPassword");
    const confirm = document.getElementById("confirmPassword");
    const message = document.getElementById("registerMessage");

    function validateName() {

        const error = name.value.trim() === ""
            ? "Full name is required."
            : "";

        setError(name, "nameError", error);

        return error === "";

    }

    function validateConfirmPassword() {

        let error = "";

        if (confirm.value === "") {
            error = "Please confirm your password.";
        } else if (confirm.value !== password.value) {
            error = "Passwords do not match.";
        }

        setError(confirm, "confirmPasswordError", error);

        return error === "";

    }

    name.addEventListener("input", validateName);

    email.addEventListener("input", function () {
        validateEmail(email, "registerEmailError");
    });

    password.addEventListener("input", function () {

        validatePassword(password, "registerPasswordError");

        if (confirm.value !== "") {
            validateConfirmPassword();
        }

    });

    confirm.addEventListener("input", validateConfirmPassword);

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nameValid = validateName();

        const emailValid = validateEmail(
            email,
            "registerEmailError"
        );

        const passwordValid = validatePassword(
            password,
            "registerPasswordError"
        );

        const confirmValid = validateConfirmPassword();

        if (
            nameValid &&
            emailValid &&
            passwordValid &&
            confirmValid
        ) {

            setFormMessage(
                message,
                "Registration form validated successfully. No account was created or stored.",
                "success"
            );

        } else {

            setFormMessage(
                message,
                "Please correct the highlighted fields.",
                "error-text"
            );

        }

    });

}

// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const message = document.getElementById("contactMessage");
    const status = document.getElementById("contactStatus");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let isValid = true;

        if (name.value.trim() === "") {

            setError(
                name,
                "contactNameError",
                "Please enter your name."
            );

            isValid = false;

        } else {

            setError(name, "contactNameError", "");

        }

        if (!emailPattern.test(email.value.trim())) {

            setError(
                email,
                "contactEmailError",
                "Please enter a valid email address."
            );

            isValid = false;

        } else {

            setError(email, "contactEmailError", "");

        }

        if (message.value.trim() === "") {

            setError(
                message,
                "contactMessageError",
                "Please enter your message."
            );

            isValid = false;

        } else {

            setError(message, "contactMessageError", "");

        }

        if (isValid) {

            setFormMessage(
                status,
                "Thank you, " + name.value.trim() +
                "! Your demo message has been received on this page.",
                "success"
            );

            contactForm.reset();

        } else {

            setFormMessage(
                status,
                "Please correct the highlighted fields.",
                "error-text"
            );

        }

    });

}
