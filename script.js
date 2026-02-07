// Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const floatingLogo = document.querySelector('.floating-logo');

// --- Interactive Floating Logo (Message then Hide) ---
if (floatingLogo) {
    floatingLogo.addEventListener('click', () => {
        const bubble = floatingLogo.querySelector('.floating-bubble');
        if (bubble) bubble.classList.add('visible');

        // Show message first, then hide the entire logo after a delay
        setTimeout(() => {
            floatingLogo.classList.add('hidden');
            if (bubble) bubble.classList.remove('visible');
        }, 2500); // 2.5 seconds delay
    });

    // Also handle touch for mobile consistency
    floatingLogo.addEventListener('touchstart', (e) => {
        // Trigger same click-to-hide logic on touch
        const bubble = floatingLogo.querySelector('.floating-bubble');
        if (bubble) bubble.classList.add('visible');

        setTimeout(() => {
            floatingLogo.classList.add('hidden');
            if (bubble) bubble.classList.remove('visible');
        }, 2500);
    }, { passive: true });
}

// Toggle Mobile Menu
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Animate hamburger lines
    const lines = document.querySelectorAll('.line');
    lines[0].classList.toggle('rotate-down');
    lines[1].classList.toggle('fade-out');
    lines[2].classList.toggle('rotate-up');
});

// --- Mouse Trail Effect (Stars) ---
document.addEventListener('mousemove', function (e) {
    createStar(e.pageX, e.pageY);
});

function createStar(x, y) {
    const star = document.createElement('div');
    star.classList.add('star');

    // Randomize size slightly
    const size = Math.random() * 2 + 1; // 1px to 3px
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;

    // Position
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;

    // Random color tint (optional, mostly white but can have slight blue/purple tint)
    const colors = ['#ffffff', '#a5b4fc', '#c084fc'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    star.style.background = randomColor;
    star.style.boxShadow = `0 0 5px ${randomColor}`;

    document.body.appendChild(star);

    // Remove after animation completes (1s matches CSS)
    setTimeout(() => {
        star.remove();
    }, 1000);
}


// --- AI Speech Bubble Animation ---
const bubble = document.getElementById('ai-bubble');
const messages = [
    "Hi 👋",
    "I am Lumi 🤖",
    "AI for Kishore 🚀",
    "Welcome to Lumi AI 🌍"
];

let msgIndex = 0;

function cycleBubbleText() {
    if (!bubble) return;

    // Fade out
    bubble.classList.remove('visible');

    setTimeout(() => {
        // Change text
        bubble.innerText = messages[msgIndex];

        // Fade in
        bubble.classList.add('visible');

        // Increment index
        msgIndex = (msgIndex + 1) % messages.length;

    }, 500); // Wait for fade out transition (0.4s)
}

// Start sequence
// Initial Show
setTimeout(() => {
    cycleBubbleText();
    // Cycle every 3 seconds
    setInterval(cycleBubbleText, 3500);
}, 1000);
