const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navigationLinks = document.querySelectorAll(".nav-links a");

function closeMenu(restoreFocus = false) {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    if (restoreFocus) menuToggle.focus();
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            closeMenu();
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navLinks.classList.contains("active")) {
            closeMenu(true);
        }
    });

    if (window.matchMedia) {
        const desktopQuery = window.matchMedia("(min-width: 761px)");
        const closeOnDesktop = function (event) {
            if (event.matches) closeMenu();
        };

        if (desktopQuery.addEventListener) {
            desktopQuery.addEventListener("change", closeOnDesktop);
        } else if (desktopQuery.addListener) {
            desktopQuery.addListener(closeOnDesktop);
        }
    }
}

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");
let lastImageTrigger = null;

if (lightbox && lightboxImage && lightboxClose) {
    document.querySelectorAll(".image-trigger").forEach(function (trigger) {
        trigger.addEventListener("click", function () {
            const image = trigger.querySelector("img");
            if (!image) return;

            lastImageTrigger = trigger;
            lightboxImage.src = image.currentSrc || image.src;
            lightboxImage.alt = image.alt;
            lightbox.showModal();
            lightboxClose.focus();
        });
    });

    lightboxClose.addEventListener("click", function () {
        lightbox.close();
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", function () {
        lightboxImage.removeAttribute("src");
        lightboxImage.alt = "";
        if (lastImageTrigger && lastImageTrigger.isConnected) {
            lastImageTrigger.focus();
        }
    });
}

