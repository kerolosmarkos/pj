/* =========================
   TESTIMONIALS MODULE
========================= */

const testimonialsData = [
    {
        name: "Sarah Whitmore",
        role: "Homeowner, Beverly Hills",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85",
        text: "Aurum Estates delivered a world-class experience from viewing to closing. Their discretion, market knowledge and attention to detail were exceptional."
    },
    {
        name: "Robert Chen",
        role: "Investor, Miami",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=85",
        text: "Their investment team helped me acquire high-performing luxury properties with strong long-term appreciation potential."
    },
    {
        name: "Eleanor Vanderbilt",
        role: "Seller, Malibu",
        rating: 5,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=85",
        text: "Selling our estate required privacy and precision. Aurum handled every detail beautifully and exceeded expectations."
    }
];

let testimonialIndex = 0;
let testimonialTimer = null;

document.addEventListener("DOMContentLoaded", () => {
    initTestimonials();
});

function initTestimonials() {
    if (!document.getElementById("testimonialCard")) return;

    renderTestimonial();

    document.getElementById("testimonialPrev")?.addEventListener("click", () => {
        changeTestimonial(-1);
        restartTestimonials();
    });

    document.getElementById("testimonialNext")?.addEventListener("click", () => {
        changeTestimonial(1);
        restartTestimonials();
    });

    testimonialTimer = setInterval(() => changeTestimonial(1), 5500);
}

function renderTestimonial() {
    const card = document.getElementById("testimonialCard");
    const dots = document.getElementById("testimonialDots");
    const item = testimonialsData[testimonialIndex];

    if (!card || !dots) return;

    card.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="stars">${"★".repeat(item.rating)}</div>
        <p>“${item.text}”</p>
        <h3>${item.name}</h3>
        <span>${item.role}</span>
    `;

    dots.innerHTML = testimonialsData.map((_, index) => `
        <button class="${index === testimonialIndex ? "active" : ""}" data-index="${index}" aria-label="Testimonial ${index + 1}"></button>
    `).join("");

    dots.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {
            testimonialIndex = Number(button.dataset.index);
            renderTestimonial();
            restartTestimonials();
        });
    });
}

function changeTestimonial(direction) {
    testimonialIndex += direction;

    if (testimonialIndex < 0) testimonialIndex = testimonialsData.length - 1;
    if (testimonialIndex >= testimonialsData.length) testimonialIndex = 0;

    renderTestimonial();
}

function restartTestimonials() {
    clearInterval(testimonialTimer);
    testimonialTimer = setInterval(() => changeTestimonial(1), 5500);
}