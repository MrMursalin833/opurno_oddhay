/* =========================================
   TYPING EFFECT
========================================= */

const typingText = document.getElementById("typingText");

const text = "একটা গল্প ছিল...";

let typingIndex = 0;

function typingEffect() {

    if (typingIndex < text.length) {

        typingText.textContent += text.charAt(typingIndex);

        typingIndex++;

        setTimeout(typingEffect, 130);

    }

}

typingEffect();


/* =========================================
   START STORY
========================================= */

const startBtn = document.getElementById("startBtn");
const opening = document.getElementById("opening");
const story = document.getElementById("story");

startBtn.addEventListener("click", function () {

    opening.style.opacity = "0";

    opening.style.transform = "scale(1.03)";

    opening.style.transition =
        "opacity 1s ease, transform 1s ease";


    setTimeout(function () {

        opening.style.display = "none";

        story.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        revealElements();

    }, 1000);

});


/* =========================================
   SCROLL REVEAL
========================================= */

const revealItems = document.querySelectorAll(
    ".chapter, .memory-section, .diary-section, .ending-section"
);

revealItems.forEach(function (element) {

    element.classList.add("reveal");

});


function revealElements() {

    const windowHeight = window.innerHeight;

    revealItems.forEach(function (element) {

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight * 0.85) {

            element.classList.add("visible");

        }

    });

}


window.addEventListener("scroll", revealElements);


/* =========================================
   BACKGROUND MUSIC
========================================= */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;


musicBtn.addEventListener("click", function () {

    if (!musicPlaying) {

        music.play()
            .then(function () {

                musicPlaying = true;

                musicBtn.textContent = "❚❚";

            })
            .catch(function () {

                alert(
                    "Music চালু করতে আবার Music button চাপুন।"
                );

            });

    } else {

        music.pause();

        musicPlaying = false;

        musicBtn.textContent = "♪";

    }

});


/* =========================================
   MUSIC BUTTON ANIMATION
========================================= */

music.addEventListener("play", function () {

    musicBtn.classList.add("playing");

});


music.addEventListener("pause", function () {

    musicBtn.classList.remove("playing");

});


/* =========================================
   PARALLAX MOON
========================================= */

const moon = document.querySelector(".moon");

window.addEventListener("scroll", function () {

    const scrollPosition = window.scrollY;

    moon.style.transform =
        `translateY(${scrollPosition * 0.12}px)`;

});


/* =========================================
   PAGE LOAD
========================================= */

window.addEventListener("load", function () {

    window.scrollTo(0, 0);

});