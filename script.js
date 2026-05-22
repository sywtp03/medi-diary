/* script.js */
/* =======================================================
   MY MEDI DIARY - FULL SCRIPT
======================================================= */

/* =======================================================
   POPUP
======================================================= */

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

window.addEventListener("load", () => {

  if(popup){

    setTimeout(() => {
      popup.classList.add("show");
    }, 1200);

  }

});

if(closePopup){

  closePopup.addEventListener("click", () => {
    popup.classList.remove("show");
  });

}

/* =======================================================
   CARD HOVER EFFECT
======================================================= */

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

  card.addEventListener("mouseenter", () => {

    card.style.transform =
      "translateY(-8px) scale(1.01)";

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform =
      "translateY(0px) scale(1)";

  });

});

/* =======================================================
   SIDE TAB SCROLL
======================================================= */

const tabs = document.querySelectorAll(".tab");

tabs.forEach((tab, index) => {

  tab.addEventListener("click", () => {

    if(cards[index]){

      cards[index].scrollIntoView({
        behavior:"smooth",
        block:"center"
      });

    }

  });

});

/* =======================================================
   CARD BUTTON PAGE LINK
======================================================= */

const cardButtons =
document.querySelectorAll(".card button");

cardButtons.forEach((btn, index) => {

  btn.addEventListener("click", () => {

    const pages = [
      "pages/trust.html",
      "pages/activity.html",
      "pages/dashboard.html",
      "pages/review.html"
    ];

    window.location.href = pages[index];

  });

});

/* =======================================================
   FLOATING SPARKLE
======================================================= */

function createSparkle(){

  const sparkle =
  document.createElement("div");

  sparkle.innerHTML = "✨";

  sparkle.style.position = "fixed";
  sparkle.style.left =
    Math.random() * window.innerWidth + "px";

  sparkle.style.top =
    window.innerHeight + "px";

  sparkle.style.fontSize =
    Math.random() * 20 + 10 + "px";

  sparkle.style.opacity = "0.7";
  sparkle.style.pointerEvents = "none";
  sparkle.style.zIndex = "1";

  document.body.appendChild(sparkle);

  const duration =
    Math.random() * 3000 + 2000;

  sparkle.animate(
    [
      {
        transform:"translateY(0px)",
        opacity:0
      },
      {
        opacity:1
      },
      {
        transform:
        `translateY(-${window.innerHeight + 200}px)`,
        opacity:0
      }
    ],
    {
      duration:duration
    }
  );

  setTimeout(() => {
    sparkle.remove();
  }, duration);

}

setInterval(createSparkle, 900);

/* =======================================================
   ACTIVE NAV
======================================================= */

const navLinks =
document.querySelectorAll(".bottom-nav a");

navLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

  });

});

/* =======================================================
   SCROLL FADE ANIMATION
======================================================= */

const fadeElements = document.querySelectorAll(
  ".info-card, .exercise-card, .review-card, .dash-card"
);

function fadeInOnScroll(){

  fadeElements.forEach((element) => {

    const elementTop =
      element.getBoundingClientRect().top;

    const windowHeight =
      window.innerHeight;

    if(elementTop < windowHeight - 100){

      element.style.opacity = "1";
      element.style.transform =
      "translateY(0px)";

    }

  });

}

fadeElements.forEach((element) => {

  element.style.opacity = "0";
  element.style.transform =
  "translateY(40px)";

  element.style.transition =
  "all .7s ease";

});

window.addEventListener(
  "scroll",
  fadeInOnScroll
);

fadeInOnScroll();

/* =======================================================
   HERO IMAGE PARALLAX
======================================================= */

const heroImage =
document.querySelector(".hero-image img");

window.addEventListener("mousemove", (e) => {

  if(heroImage){

    const x =
      (window.innerWidth / 2 - e.pageX) / 40;

    const y =
      (window.innerHeight / 2 - e.pageY) / 40;

    heroImage.style.transform =
      `translate(${x}px, ${y}px)`;

  }

});

/* =======================================================
   BUTTON RIPPLE EFFECT
======================================================= */

const allButtons =
document.querySelectorAll("button");

allButtons.forEach((button) => {

  button.addEventListener("click", function(e){

    const ripple =
    document.createElement("span");

    ripple.classList.add("ripple");

    const rect =
    button.getBoundingClientRect();

    ripple.style.left =
      e.clientX - rect.left + "px";

    ripple.style.top =
      e.clientY - rect.top + "px";

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);

  });

});

/* =======================================================
   RIPPLE STYLE
======================================================= */

const style =
document.createElement("style");

style.innerHTML = `

button{
  position:relative;
  overflow:hidden;
}

.ripple{
  position:absolute;
  width:20px;
  height:20px;
  background:rgba(255,255,255,0.7);
  border-radius:50%;
  transform:scale(0);
  animation:ripple .6s linear;
  pointer-events:none;
}

@keyframes ripple{

  to{
    transform:scale(18);
    opacity:0;
  }

}

`;

document.head.appendChild(style);