
const birthdayDate = new Date(2027, 1, 16, 0, 0, 0).getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = birthdayDate - now;

    if (difference <= 0) {
        document.getElementById("countdown").innerHTML =
            "<h2>Today is all about you! ♡</h2>";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(3, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// SCROLL REVEAL EFFECT

const revealElements = document.querySelectorAll(
    ".section-heading, .countdown-section .countdown, .site-footer, .photo-card, .marquee-section, .celebration-section"
);

revealElements.forEach((element) => {
    element.classList.add("scroll-reveal");
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

/* CREATE FLOATING PARTICLES */

const particlesContainer = document.querySelector(
    ".particles-container"
);

for (let i = 0; i < 25; i++) {
    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (10 + Math.random() * 15) + "s";
    particle.style.animationDelay = (Math.random() * 15) + "s";

    const size = (2 + Math.random() * 3) + "px";
    particle.style.width = size;
    particle.style.height = size;

    particlesContainer.appendChild(particle);
}

/* PHOTO LIGHTBOX */

function openPhoto(card) {
    const image = card.querySelector("img");
    const caption = card.querySelector("p");

    if (!image) return;

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const lightboxCaption = document.getElementById("lightbox-caption");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt || "A special memory";
    lightboxCaption.textContent = caption ? caption.textContent : "";

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closePhoto() {
    const lightbox = document.getElementById("lightbox");

    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

document.addEventListener("click", function(event) {
    const card = event.target.closest(".photo-card");

    if (card) {
        openPhoto(card);
    }

    if (event.target.id === "lightbox") {
        closePhoto();
    }

    if (event.target.closest(".lightbox-close")) {
        closePhoto();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closePhoto();
    }
});


/* BIRTHDAY CELEBRATION CONFETTI */

const celebrateButton = document.getElementById("celebrateButton");
const confettiContainer = document.getElementById("confetti-container");

celebrateButton.addEventListener("click", function() {

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("span");

        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "%";
        piece.style.animationDelay = Math.random() * 1.5 + "s";
        piece.style.animationDuration = (2.5 + Math.random() * 2) + "s";

        if (Math.random() > 0.5) {
            piece.style.borderRadius = "50%";
        }

        confettiContainer.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }

});
// SCROLL PROGRESS BAR
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", function () {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        (window.scrollY / scrollableHeight) * 100;

    scrollProgress.style.width = progress + "%";
});
// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// CUSTOM GOLD CURSOR
const customCursor = document.getElementById("customCursor");

if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", function (event) {
        customCursor.style.left = event.clientX + "px";
        customCursor.style.top = event.clientY + "px";
    });

    document.querySelectorAll("a, button, .photo-card").forEach(element => {
        element.addEventListener("mouseenter", () => {
            customCursor.classList.add("hovering");
        });

        element.addEventListener("mouseleave", () => {
            customCursor.classList.remove("hovering");
        });
    });
} else {
    customCursor.style.display = "none";
}
// PAGE LOADER
window.addEventListener("load", function () {
    const pageLoader = document.getElementById("pageLoader");

    setTimeout(function () {
        pageLoader.classList.add("loader-hidden");
    }, 800);
});

// CLICK SPARKLE EFFECT
document.addEventListener("click", function (event) {
    const sparkle = document.createElement("span");

    sparkle.classList.add("click-sparkle");
    sparkle.textContent = "✦";

    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 900);
});

// HERO PARALLAX EFFECT
const hero = document.querySelector(".hero");
const heroContent = document.querySelector(".hero-content");

window.addEventListener("scroll", function () {
    if (window.innerWidth > 768 && hero && heroContent) {
        const scrollPosition = window.scrollY;

        if (scrollPosition < hero.offsetHeight) {
            heroContent.style.transform =
                `translateY(${scrollPosition * 0.18}px)`;
            heroContent.style.opacity =
                1 - scrollPosition / hero.offsetHeight;
        }
    }
});