/* =========================
   ANIMATION MODULE
========================= */

document.addEventListener("DOMContentLoaded", () => {
    initRevealAnimations();
    initCounters();
    initProjectTabs();
});

function initRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");

    if (!elements.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );

    elements.forEach((element) => observer.observe(element));
}

function initCounters() {
    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                animateCounter(entry.target);
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    const duration = 1500;
    const start = performance.now();

    const update = (time) => {
        const progress = Math.min((time - start) / duration, 1);
        const value = Math.floor(progress * target);

        counter.textContent = value.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counter.textContent = `${target.toLocaleString()}+`;
        }
    };

    requestAnimationFrame(update);
}

function initProjectTabs() {
    const tabs = document.querySelectorAll(".project-tab");
    const cards = document.querySelectorAll(".project-card");

    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const filter = tab.dataset.filter;

            tabs.forEach((item) => item.classList.remove("active"));
            tab.classList.add("active");

            cards.forEach((card) => {
                const match = filter === "all" || card.dataset.category === filter;
                card.style.display = match ? "block" : "none";
            });
        });
    });
}