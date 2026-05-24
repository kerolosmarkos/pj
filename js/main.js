/* =========================
   MAIN GLOBAL MODULE
========================= */

document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initBackToTop();
    initHomeFeaturedProperties();
    initHomeSearch();
});

/**
 * Loading screen.
 */
function initLoader() {
    const loader = document.getElementById("loader");

    if (!loader) return;

    window.addEventListener("load", () => {
        setTimeout(() => loader.classList.add("hidden"), 450);
    });

    setTimeout(() => loader.classList.add("hidden"), 1800);
}

/**
 * Back-to-top button.
 */
function initBackToTop() {
    const button = document.getElementById("backToTop");

    if (!button) return;

    window.addEventListener("scroll", () => {
        button.classList.toggle("show", window.scrollY > 500);
    });

    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/**
 * Home featured property cards.
 */
function initHomeFeaturedProperties() {
    const container = document.getElementById("homeFeaturedProperties");

    if (!container) return;

    const featured = [
        {
            title: "The Beverly Grand Villa",
            location: "Beverly Hills",
            type: "Villa",
            price: 12500000,
            beds: 6,
            baths: 7,
            size: 9200,
            image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85"
        },
        {
            title: "Skyline Royal Penthouse",
            location: "Manhattan",
            type: "Penthouse",
            price: 8900000,
            beds: 4,
            baths: 5,
            size: 5200,
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
        },
        {
            title: "Malibu Oceanfront Estate",
            location: "Malibu",
            type: "Mansion",
            price: 18500000,
            beds: 7,
            baths: 9,
            size: 11200,
            image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85"
        }
    ];

    container.innerHTML = featured.map((item) => {
        return `
            <article class="property-card reveal">
                <div class="property-image">
                    <img src="${item.image}" alt="${item.title}">
                    <span class="property-badge">${item.type}</span>
                </div>
                <div class="property-content">
                    <h3>${item.title}</h3>
                    <p>${item.location}</p>
                    <div class="property-price">$${item.price.toLocaleString()}</div>
                    <div class="property-meta">
                        <span>${item.beds} Beds</span>
                        <span>${item.baths} Baths</span>
                        <span>${item.size.toLocaleString()} sqft</span>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

/**
 * Home search redirects to properties page.
 */
function initHomeSearch() {
    const form = document.getElementById("homeSearchForm");

    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const location = document.getElementById("homeLocation").value;
        const type = document.getElementById("homeType").value;
        const price = document.getElementById("homePrice").value;

        const params = new URLSearchParams({
            location,
            type,
            price
        });

        window.location.href = `pages/properties.html?${params.toString()}`;
    });
}