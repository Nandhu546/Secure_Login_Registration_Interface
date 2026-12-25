// PASSWORD VISIBILITY TOGGLE

document.querySelectorAll("[data-toggle]").forEach(function (button) {

    button.addEventListener("click", function () {

        const input = document.getElementById(button.dataset.toggle);

        if (!input) {
            return;
        }

        const isPassword = input.type === "password";

        input.type = isPassword ? "text" : "password";
        button.textContent = isPassword ? "Hide" : "Show";

        button.setAttribute(
            "aria-label",
            isPassword ? "Hide password" : "Show password"
        );

    });

});
