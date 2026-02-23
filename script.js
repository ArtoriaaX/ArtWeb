const enterBtn = document.getElementById("enterBtn");
const revealSections = document.querySelectorAll(".profile, .details, .timeline, .gallery");

enterBtn.addEventListener("click", () => {
    revealSections.forEach((section) => {
        section.classList.remove("hidden");
        section.classList.add("show");
    });

    revealSections[0].scrollIntoView({
        behavior: "smooth"
    });
});

// Modal
const modal = document.getElementById("modal");
document.getElementById("abilityBtn").addEventListener("click", () => {
    modal.style.display = "flex";
});

document.getElementById("closeModal").addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.style.display = "none";
    }
});

const particlesContainer = document.querySelector(".particles");
const dustContainer = document.querySelector(".dust");

function createParticle() {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    const size = Math.random() * 6 + 4;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * window.innerWidth + "px";

    const duration = Math.random() * 3 + 3;
    particle.style.animationDuration = duration + "s";

    particlesContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, duration * 1000);
}

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReduced) {
    setInterval(createParticle, 250);
}

const music = document.getElementById("bgMusic");
const toggleBtn = document.getElementById("musicToggle");

music.volume = 0.4; // volume lembut

let isPlaying = false;

function playMusic() {
    if (isPlaying) {
        return;
    }
    music.play();
    toggleBtn.textContent = "🔇";
    isPlaying = true;
}

toggleBtn.addEventListener("click", () => {
    if (!isPlaying) {
        playMusic();
    } else {
        music.pause();
        toggleBtn.textContent = "🔊";
        isPlaying = false;
    }
});

enterBtn.addEventListener("click", () => {
    playMusic();
});

function createDust() {
    const speck = document.createElement("span");
    speck.classList.add("dust-speck");
    speck.style.left = Math.random() * window.innerWidth + "px";
    speck.style.top = Math.random() * window.innerHeight + "px";
    speck.style.animationDuration = Math.random() * 10 + 8 + "s";
    speck.style.opacity = Math.random() * 0.6 + 0.2;
    dustContainer.appendChild(speck);

    setTimeout(() => {
        speck.remove();
    }, 12000);
}

if (!prefersReduced) {
    setInterval(createDust, 600);
}
