
// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("show");

        const isOpen = navigation.classList.contains("show");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "✕" : "☰";
    });
}

// LIGHT AND DARK MODE

const themeButton = document.querySelector(".theme-toggle");

// Check if dark mode was previously selected
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
}

if (themeButton) {
    themeButton.textContent =
        document.body.classList.contains("dark-theme") ? "☀" : "☾";

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-theme");

        const isDark = document.body.classList.contains("dark-theme");

        themeButton.textContent = isDark ? "☀" : "☾";

        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}

// CLOSE MOBILE MENU AFTER CLICKING A LINK

if (navigation && menuButton) {
    const navLinks = navigation.querySelectorAll("a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("show");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";
        });
    });
}
