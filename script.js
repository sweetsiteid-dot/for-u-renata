/* =========================================
   A LITTLE CONFESSION FOR RENATA
   SHAKA ♡ RENATA
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const memoryBtn = document.getElementById("memoryBtn");

const yesBtn = document.getElementById("yesBtn");
const thinkBtn = document.getElementById("thinkBtn");

const answerMessage = document.getElementById("answerMessage");

const heartsContainer = document.querySelector(".hearts");


/* =========================================
   OPEN WEBSITE
========================================= */

openBtn.addEventListener("click", async () => {

    // PLAY MUSIC

    music.volume = 0.7;

    try {
        await music.play();
        musicBtn.innerHTML = "⏸ Pause Music";
    } catch (error) {
        musicBtn.innerHTML = "🎵 Play Music";
    }


    // FALLING HEARTS

    for (let i = 0; i < 80; i++) {

        const item = document.createElement("div");

        const icons = [
            "💗",
            "💕",
            "♡",
            "✨",
            "🌸"
        ];

        item.innerHTML =
            icons[Math.floor(Math.random() * icons.length)];

        item.classList.add("falling");

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.fontSize =
            (Math.random() * 20 + 18) + "px";

        item.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 4500);

    }


    // OPENING TRANSITION

    setTimeout(() => {

        opening.style.opacity = "0";
        opening.style.transition = "1s ease";

        setTimeout(() => {

            opening.style.display = "none";

            mainContent.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1000);

    }, 1500);

});


/* =========================================
   MEMORY BUTTON
========================================= */

memoryBtn.addEventListener("click", () => {

    document.getElementById("memories")
        .scrollIntoView({
            behavior: "smooth"
        });

});


/* =========================================
   MUSIC CONTROL
========================================= */

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {
            await music.play();
            musicBtn.innerHTML = "⏸ Pause Music";
        } catch (error) {
            musicBtn.innerHTML = "🎵 Play Music";
        }

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Music";

    }

});


/* KEEP MUSIC BUTTON SYNCHRONIZED */

music.addEventListener("play", () => {
    musicBtn.innerHTML = "⏸ Pause Music";
});

music.addEventListener("pause", () => {
    musicBtn.innerHTML = "🎵 Play Music";
});


/* =========================================
   AUTO SLIDER
========================================= */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");

    if (dots[index]) {
        dots[index].classList.add("active");
    }

}

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);

}

setInterval(nextSlide, 3500);


/* DOT CLICK */

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        currentSlide = index;

        showSlide(currentSlide);

    });

});


/* =========================================
   FLOATING HEARTS
========================================= */

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const icons = [
        "♡",
        "♥",
        "💕",
        "💗"
    ];

    heart.innerHTML =
        icons[Math.floor(Math.random() * icons.length)];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 20 + 18 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 8 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);

}

setInterval(createHeart, 800);


/* =========================================
   YES BUTTON
========================================= */

yesBtn.addEventListener("click", () => {

    answerMessage.innerHTML =
        "YOU JUST MADE MY DAY! ♡";

    answerMessage.style.animation =
        "fadeUp 1s ease";

    answerMessage.style.color = "#d75f8c";

    answerMessage.style.fontWeight = "600";


    // CONFETTI EFFECT

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        const icons = [
            "💗",
            "💕",
            "💖",
            "🌸",
            "✨"
        ];

        confetti.innerHTML =
            icons[Math.floor(Math.random() * icons.length)];

        confetti.classList.add("falling");

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.fontSize =
            (Math.random() * 20 + 15) + "px";

        confetti.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);

    }


    // CHANGE BUTTON TEXT

    yesBtn.innerHTML = "You Said Yes! ♡";

    yesBtn.disabled = true;

    yesBtn.style.opacity = "0.8";


    // SCROLL TO MESSAGE

    answerMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* =========================================
   THINK BUTTON
========================================= */

thinkBtn.addEventListener("click", () => {

    answerMessage.innerHTML =
        "Take your time, Renata. I'll be here, and I hope you know how special you are to me. 🤍";

    answerMessage.style.animation =
        "fadeUp 1s ease";

});


/* =========================================
   INITIAL
========================================= */

showSlide(0);


/* =========================================
   INITIAL HEARTS
========================================= */

for (let i = 0; i < 8; i++) {
    setTimeout(createHeart, i * 300);
}
