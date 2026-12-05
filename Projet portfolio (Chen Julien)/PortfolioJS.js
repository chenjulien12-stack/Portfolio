const menuToggle = document.querySelector(".navToggle");
const navLinks = document.querySelector(".nav2");

menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
});

navLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
    }
});
