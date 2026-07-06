/* ======================================================
        SCRIPT.JS
====================================================== */

const screens = document.querySelectorAll(".screen");
const nextBtns = document.querySelectorAll(".nextBtn");
const choiceBtns = document.querySelectorAll(".choice");

const startBtn = document.getElementById("start");
const music = document.getElementById("music");

let current = 0;

/* ===========================
        SCREEN CHANGE
=========================== */

function showScreen(index) {

      screens.forEach(screen => {

            screen.classList.remove("active");

      });

      screens[index].classList.add("active");

}

function nextScreen() {

      if (current < screens.length - 1) {

            current++;

            showScreen(current);

            confetti();

            randomPopup();

      }

}

/* ===========================
        START BUTTON
=========================== */

if (startBtn) {

      startBtn.addEventListener("click", () => {

            const startBtn = document.getElementById("start");
const music = document.getElementById("music");

startBtn.addEventListener("click", async () => {

    music.volume = 0.5;

    try{
        await music.play();
        console.log("Music started");
    }catch(err){
        console.error(err);
    }

    nextScreen();

});
            nextScreen();

      });

}

/* ===========================
      CONTINUE BUTTONS
=========================== */

nextBtns.forEach(btn => {

      btn.addEventListener("click", () => {

            nextScreen();

      });

});

/* ===========================
      CHOICE BUTTONS
=========================== */

choiceBtns.forEach(btn => {

      btn.addEventListener("click", () => {

            btn.style.background = "#d8ffd9";
            btn.innerHTML = "✔";

            setTimeout(() => {

                  nextScreen();

            }, 500);

      });

});

/* ===========================
      COMPLIMENT BUTTON
=========================== */

const complimentBtn = document.getElementById("compliment");
const complimentBox = document.getElementById("complimentBox");

if (complimentBtn) {

      complimentBtn.onclick = () => {

            complimentBox.style.display = "block";

            complimentBtn.style.display = "none";

            confetti();

            popup("😭 okay she definitely smiled.");

      };

}

/* ===========================
      DONT CLICK
=========================== */

const dontClick = document.getElementById("dontClick");
const caughtBox = document.getElementById("caughtBox");

if (dontClick) {

      dontClick.onclick = () => {

            caughtBox.style.display = "block";

            dontClick.style.display = "none";

            popup("💀 i literally knew it.");

      };

}

/* ===========================
      GIFT BUTTON
=========================== */

const giftBtn = document.getElementById("giftButton");
const giftReveal = document.getElementById("giftReveal");

if (giftBtn) {

      giftBtn.onclick = () => {

            giftReveal.style.display = "block";

            giftBtn.style.display = "none";

            confetti();

            popup("🎁 Gift Unlocked!");

      };

}

/* ===========================
      RESTART
=========================== */

const restart = document.getElementById("restart");

if (restart) {

      restart.onclick = () => {

            location.reload();

      };

}

/* ===========================
      CURSOR GLOW
=========================== */

const glow = document.querySelector(".cursorGlow");

document.addEventListener("mousemove", (e) => {

      glow.style.left = e.clientX - 10 + "px";

      glow.style.top = e.clientY - 10 + "px";

});

/* ===========================
      FLOATING HEARTS
=========================== */

function createHeart() {

      const heart = document.createElement("div");

      heart.className = "heart";

      heart.innerHTML = Math.random() > .5 ? "💖" : "✨";

      heart.style.left = Math.random() * 100 + "vw";

      heart.style.fontSize = (18 + Math.random() * 18) + "px";

      heart.style.animationDuration = (5 + Math.random() * 4) + "s";

      document.querySelector(".hearts").appendChild(heart);

      setTimeout(() => {

            heart.remove();

      }, 9000);

}

setInterval(createHeart, 600);

/* ===========================
      POPUPS
=========================== */

const popupTexts = [

      "✨ +100 Aura",

      "🎂 Birthday Buff Activated",

      "😂 Certified Yapper",

      "🐱 Cat Approved",

      "💖 Main Character Energy",

      "📸 Photogenic +50",

      "🌸 Too Pretty Detected",

      "👑 Birthday Queen",

      "🍰 Cake Loading..."

];

function popup(text) {

      const p = document.createElement("div");

      p.className = "popup";

      p.innerHTML = text;

      document.body.appendChild(p);

      setTimeout(() => {

            p.classList.add("show");

      }, 20);

      setTimeout(() => {

            p.classList.remove("show");

      }, 1800);

      setTimeout(() => {

            p.remove();

      }, 2300);

}

function randomPopup() {

      popup(

            popupTexts[

                  Math.floor(Math.random() * popupTexts.length)

            ]

      );

}

/* ===========================
      CONFETTI
=========================== */

function confetti() {

      for (let i = 0; i < 70; i++) {

            const piece = document.createElement("div");

            piece.className = "confetti";

            piece.style.left = Math.random() * 100 + "vw";

            piece.style.background =

                  `hsl(${Math.random()*360},100%,70%)`;

            piece.style.animationDuration =

                  (2 + Math.random() * 2) + "s";

            piece.style.transform =

                  `rotate(${Math.random()*360}deg)`;

            document.body.appendChild(piece);

            setTimeout(() => {

                  piece.remove();

            }, 4000);

      }

}

/* ===========================
      RANDOM POPUPS
=========================== */

setInterval(() => {

      if (current > 0 && Math.random() > .6) {

            randomPopup();

      }

}, 9000);

/* ===========================
      KEYBOARD SHORTCUT
=========================== */

document.addEventListener("keydown", (e) => {

      if (e.key === "ArrowRight") {

            nextScreen();

      }

});

/* ===========================
      FUNNY CONSOLE
=========================== */

console.clear();

console.log("%c🎂 HAPPY BIRTHDAY JANANI ❤️", "font-size:34px;font-weight:bold;color:#ff5ca8");

console.log("%cMade with memes, zero sleep and lots of love 😭", "font-size:18px;color:#666");

console.log("%c— Mithun", "font-size:20px;color:#7c5cff");
