const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const sections = document.querySelectorAll("main section[id]");

function closeMenu() {
    if (!navToggle || !navMenu) {
        return;
    }

    navToggle.classList.remove("active");
    navMenu.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
}

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");

        navToggle.classList.toggle("active", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 860) {
        closeMenu();
    }
});

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
});

sections.forEach((section) => sectionObserver.observe(section));

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const name = String(formData.get("name")).trim();
        const senderEmail = String(formData.get("email")).trim();
        const subject = String(formData.get("subject")).trim() || `Portfolio message from ${name}`;
        const message = String(formData.get("message")).trim();
        const body = `${message}\n\nFrom: ${name}\nEmail: ${senderEmail}`;
        const mailto = `mailto:islesmiguelponce57@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailto;
    });
}

const clickMotionTriggers = document.querySelectorAll(
    ".certificate-card, .project-link, .nav-cv-button, .contact-form button"
);

clickMotionTriggers.forEach((trigger) => {
    const motionTarget = trigger.matches(".project-link")
        ? trigger.closest(".project-card")
        : trigger;

    if (!motionTarget) {
        return;
    }

    trigger.addEventListener("click", () => {
        motionTarget.classList.add("motion-reset");
    });

    motionTarget.addEventListener("pointerleave", () => {
        motionTarget.classList.remove("motion-reset");
    });
});
