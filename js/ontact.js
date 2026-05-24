/* =========================
   CONTACT MODULE
========================= */

document.addEventListener("DOMContentLoaded", () => {
    initContactForm();
});

function initContactForm() {
    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const valid = validateForm(form);
        const status = document.getElementById("formStatus");

        if (!valid) {
            if (status) {
                status.textContent = getMessage("formError", "Please correct the highlighted fields.");
                status.className = "form-status error";
            }
            return;
        }

        if (status) {
            status.textContent = getMessage("formSuccess", "Thank you. Your request has been submitted successfully.");
            status.className = "form-status success";
        }

        form.reset();

        setTimeout(() => {
            if (status) {
                status.textContent = "";
                status.className = "form-status";
            }
        }, 5000);
    });
}

function validateForm(form) {
    let valid = true;

    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const message = form.querySelector("#message");
    const phone = form.querySelector("#phone");

    clearErrors(form);

    if (!name.value.trim() || name.value.trim().length < 3) {
        showError(name, getMessage("nameError", "Please enter your full name."));
        valid = false;
    }

    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        showError(email, getMessage("emailError", "Please enter a valid email address."));
        valid = false;
    }

    if (phone.value.trim() && !/^[0-9+\-\s()]{7,20}$/.test(phone.value.trim())) {
        showError(phone, getMessage("phoneError", "Please enter a valid phone number."));
        valid = false;
    }

    if (!message.value.trim() || message.value.trim().length < 10) {
        showError(message, getMessage("messageError", "Message must be at least 10 characters."));
        valid = false;
    }

    return valid;
}

function clearErrors(form) {
    form.querySelectorAll(".form-group small").forEach((small) => {
        small.textContent = "";
    });

    form.querySelectorAll("input, textarea, select").forEach((field) => {
        field.classList.remove("input-error");
    });
}

function showError(field, message) {
    field.classList.add("input-error");

    const group = field.closest(".form-group");
    const small = group ? group.querySelector("small") : null;

    if (small) {
        small.textContent = message;
    }
}

/**
 * Safe translated message helper.
 */
function getMessage(key, fallback) {
    if (window.AurumI18n && typeof window.AurumI18n.t === "function") {
        return window.AurumI18n.t(key, fallback);
    }

    return fallback;
}