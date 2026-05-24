/* =========================
   THEME MODULE
========================= */

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
});

function initTheme() {
    const html = document.documentElement;
    const toggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("aurum-theme") || "dark";
    applyTheme(savedTheme);

    if (!toggle) return;

    toggle.addEventListener("click", () => {
        const currentTheme = html.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(currentTheme);
        localStorage.setItem("aurum-theme", currentTheme);
    });
}

function applyTheme(theme) {
    const html = document.documentElement;
    const toggle = document.getElementById("themeToggle");

    html.dataset.theme = theme;

    if (toggle) {
        toggle.textContent = theme === "dark" ? "🌙" : "☀️";
        toggle.setAttribute(
            "aria-label",
            theme === "dark" ? "Dark mode active" : "Light mode active"
        );
    }
}