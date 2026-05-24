/* =========================
   NAVBAR MODULE
========================= */

document.addEventListener("DOMContentLoaded", () => {
    initStickyNavbar();
    initMobileMenu();
});

function initStickyNavbar() {
    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    const handleScroll = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
}

function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("navMenu");

    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
        toggle.classList.toggle("active");
        menu.classList.toggle("active");
        document.body.classList.toggle("nav-open");
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            toggle.classList.remove("active");
            menu.classList.remove("active");
            document.body.classList.remove("nav-open");
        });
    });
}