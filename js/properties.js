/* =========================
   PROPERTIES MODULE
========================= */

const properties = [
    {
        id: 1,
        title: "The Beverly Grand Villa",
        location: "Beverly Hills",
        type: "Villa",
        price: 12500000,
        beds: 6,
        baths: 7,
        size: 9200,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85",
        description: "A private luxury villa with landscaped gardens, cinema room, spa, smart-home automation and panoramic city views."
    },
    {
        id: 2,
        title: "Skyline Royal Penthouse",
        location: "Manhattan",
        type: "Penthouse",
        price: 8900000,
        beds: 4,
        baths: 5,
        size: 5200,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
        description: "A refined penthouse with floor-to-ceiling glass, private terrace, concierge service and panoramic skyline views."
    },
    {
        id: 3,
        title: "Malibu Oceanfront Estate",
        location: "Malibu",
        type: "Mansion",
        price: 18500000,
        beds: 7,
        baths: 9,
        size: 11200,
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
        description: "A landmark oceanfront mansion with private beach access, infinity pool, guest residence and wellness suite."
    },
    {
        id: 4,
        title: "Miami Waterfront Residence",
        location: "Miami",
        type: "Villa",
        price: 6500000,
        beds: 5,
        baths: 6,
        size: 7100,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
        description: "A modern waterfront villa with dock access, open living areas, premium finishes and resort-style amenities."
    },
    {
        id: 5,
        title: "Central Park Luxury Apartment",
        location: "Manhattan",
        type: "Apartment",
        price: 2900000,
        beds: 3,
        baths: 3,
        size: 2700,
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=85",
        description: "An elegant apartment overlooking Central Park with designer interiors, secure building amenities and timeless layouts."
    },
    {
        id: 6,
        title: "Palm Island Modern Mansion",
        location: "Miami",
        type: "Mansion",
        price: 11000000,
        beds: 6,
        baths: 8,
        size: 9800,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
        description: "A contemporary mansion with marina access, glass architecture, entertainment lounge and exceptional privacy."
    },
    {
        id: 7,
        title: "Beverly Hills Glass Estate",
        location: "Beverly Hills",
        type: "Mansion",
        price: 15800000,
        beds: 7,
        baths: 8,
        size: 10500,
        image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1000&q=85",
        description: "A dramatic glass estate with gallery-like interiors, landscaped courtyards, pool pavilion and private office wing."
    },
    {
        id: 8,
        title: "Malibu Cliffside Villa",
        location: "Malibu",
        type: "Villa",
        price: 7800000,
        beds: 4,
        baths: 5,
        size: 6100,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
        description: "A serene cliffside villa with ocean views, natural stone finishes, outdoor kitchen and private sunset terrace."
    }
];

let filteredProperties = [...properties];
let currentPage = 1;
const itemsPerPage = 6;
let activeCategory = "all";

document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("propertiesGrid")) return;

    applyHomeSearchParams();
    initPropertyFilters();
    initCategoryFilters();
    initPropertyModal();
    filterAndRender();
});

/**
 * Read URL params from home page search.
 */
function applyHomeSearchParams() {
    const params = new URLSearchParams(window.location.search);

    const type = params.get("type");
    const price = params.get("price");

    if (type && document.getElementById("filterType")) {
        document.getElementById("filterType").value = type;
        activeCategory = type;
    }

    if (price && document.getElementById("filterPrice")) {
        document.getElementById("filterPrice").value = price;
    }

    // Optional location param from home search is applied through text search.
    const location = params.get("location");
    if (location && location !== "all" && document.getElementById("propertySearch")) {
        document.getElementById("propertySearch").value = location;
    }
}

/**
 * Initialize search and select filters.
 */
function initPropertyFilters() {
    const form = document.getElementById("propertyFilters");
    const search = document.getElementById("propertySearch");
    const selects = ["filterType", "filterBedrooms", "filterPrice"]
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            currentPage = 1;
            filterAndRender();
        });
    }

    if (search) {
        search.addEventListener("input", () => {
            currentPage = 1;
            filterAndRender();
        });
    }

    selects.forEach((select) => {
        select.addEventListener("change", () => {
            currentPage = 1;

            if (select.id === "filterType") {
                activeCategory = select.value;
                syncCategoryButtons();
            }

            filterAndRender();
        });
    });
}

/**
 * Initialize category buttons.
 */
function initCategoryFilters() {
    const buttons = document.querySelectorAll(".category-btn");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.category;
            currentPage = 1;

            const typeSelect = document.getElementById("filterType");
            if (typeSelect) {
                typeSelect.value = activeCategory;
            }

            syncCategoryButtons();
            filterAndRender();
        });
    });

    syncCategoryButtons();
}

/**
 * Synchronize active category UI.
 */
function syncCategoryButtons() {
    document.querySelectorAll(".category-btn").forEach((button) => {
        button.classList.toggle("active", button.dataset.category === activeCategory);
    });
}

/**
 * Filter and render paginated properties.
 */
function filterAndRender() {
    const searchValue = (document.getElementById("propertySearch")?.value || "").toLowerCase().trim();
    const typeValue = document.getElementById("filterType")?.value || "all";
    const bedroomValue = document.getElementById("filterBedrooms")?.value || "all";
    const priceValue = Number(document.getElementById("filterPrice")?.value || 999999999);

    filteredProperties = properties.filter((property) => {
        const matchesSearch =
            property.title.toLowerCase().includes(searchValue) ||
            property.location.toLowerCase().includes(searchValue) ||
            property.type.toLowerCase().includes(searchValue);

        const matchesType = typeValue === "all" || property.type === typeValue;
        const matchesCategory = activeCategory === "all" || property.type === activeCategory;
        const matchesBedrooms = bedroomValue === "all" || property.beds >= Number(bedroomValue);
        const matchesPrice = property.price <= priceValue;

        return matchesSearch && matchesType && matchesCategory && matchesBedrooms && matchesPrice;
    });

    renderProperties();
    renderPagination();
}

/**
 * Render properties grid.
 */
function renderProperties() {
    const grid = document.getElementById("propertiesGrid");
    if (!grid) return;

    const tr = window.AurumI18n?.t || ((key, fallback) => fallback);

    const start = (currentPage - 1) * itemsPerPage;
    const pageItems = filteredProperties.slice(start, start + itemsPerPage);

    if (!pageItems.length) {
        grid.innerHTML = `
            <div class="premium-card" style="grid-column: 1 / -1; text-align:center;">
                <h3>${tr("noProperties", "No properties found")}</h3>
                <p>${tr("noPropertiesText", "Try changing your search or filter criteria.")}</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = pageItems.map((property) => `
        <article class="property-card reveal active">
            <div class="property-image">
                <img src="${property.image}" alt="${property.title}">
                <span class="property-badge">${property.type}</span>
            </div>

            <div class="property-content">
                <h3>${property.title}</h3>
                <p>${property.location}</p>
                <div class="property-price">$${property.price.toLocaleString()}</div>

                <div class="property-meta">
                    <span>${property.beds} ${tr("beds", "Beds")}</span>
                    <span>${property.baths} ${tr("baths", "Baths")}</span>
                    <span>${property.size.toLocaleString()} ${tr("sqft", "sqft")}</span>
                </div>

                <button class="btn btn-gold details-btn" data-id="${property.id}" style="margin-top:20px;width:100%;">
                    ${tr("viewDetails", "View Details")}
                </button>
            </div>
        </article>
    `).join("");

    document.querySelectorAll(".details-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const property = properties.find((item) => item.id === Number(button.dataset.id));
            if (property) openModal(property);
        });
    });
}

/**
 * Render pagination controls.
 */
function renderPagination() {
    const pagination = document.getElementById("pagination");
    if (!pagination) return;

    const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);

    if (totalPages <= 1) {
        pagination.innerHTML = "";
        return;
    }

    pagination.innerHTML = Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;
        return `<button class="${page === currentPage ? "active" : ""}" data-page="${page}">${page}</button>`;
    }).join("");

    pagination.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {
            currentPage = Number(button.dataset.page);
            renderProperties();
            renderPagination();
            window.scrollTo({ top: document.getElementById("propertiesGrid").offsetTop - 120, behavior: "smooth" });
        });
    });
}

/**
 * Initialize modal close actions.
 */
function initPropertyModal() {
    const modal = document.getElementById("propertyModal");
    const close = document.getElementById("modalClose");

    if (!modal || !close) return;

    close.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeModal();
    });
}

/**
 * Open property modal.
 */
function openModal(property) {
    const modal = document.getElementById("propertyModal");
    const content = document.getElementById("modalContent");
    const tr = window.AurumI18n?.t || ((key, fallback) => fallback);

    if (!modal || !content) return;

    content.innerHTML = `
        <div class="modal-content-image">
            <img src="${property.image}" alt="${property.title}">
        </div>

        <div class="modal-content-body">
            <span class="eyebrow">${property.type}</span>
            <h2>${property.title}</h2>
            <p>${property.location}</p>

            <div class="property-price">$${property.price.toLocaleString()}</div>

            <div class="property-meta">
                <span>${property.beds} ${tr("beds", "Beds")}</span>
                <span>${property.baths} ${tr("baths", "Baths")}</span>
                <span>${property.size.toLocaleString()} ${tr("sqft", "sqft")}</span>
            </div>

            <p style="margin-top:22px;">${property.description}</p>

            <a href="contact.html" class="btn btn-gold" style="margin-top:26px;">
                ${tr("requestViewing", "Request Private Viewing")}
            </a>
        </div>
    `;

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}
/**
 * Close property modal.
 */
function closeModal() {
    const modal = document.getElementById("propertyModal");
    if (!modal) return;

    modal.classList.remove("show");
    document.body.style.overflow = "";
}
window.addEventListener("aurum-language-change", () => {
    if (document.getElementById("propertiesGrid")) {
        renderProperties();
    }
});