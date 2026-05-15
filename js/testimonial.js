const testimonialTrack =
document.getElementById("testimonialTrack");

/* ORIGINAL CARDS */

const originalCards =
document.querySelectorAll(".testimonial-card");

/* CLONE FIRST FEW CARDS */

originalCards.forEach((card) => {

  const clone = card.cloneNode(true);

  testimonialTrack.appendChild(clone);

});

let testimonialIndex = 0;

/* VISIBLE CARDS */

function getVisibleCards(){

  if(window.innerWidth <= 768){

    return 1;

  }else if(window.innerWidth <= 991){

    return 2;

  }

  return 3;

}

/* AUTO SLIDE */

function moveTestimonials(){

  const cards =
  document.querySelectorAll(".testimonial-card");

  const cardWidth =
  cards[0].offsetWidth + 30;

  testimonialIndex++;

  testimonialTrack.style.transition =
  "0.6s ease";

  testimonialTrack.style.transform =
  `translateX(-${testimonialIndex * cardWidth}px)`;

  /* LAST KI VACHINAPPUDU */

  if(testimonialIndex >= originalCards.length){

    setTimeout(() => {

      testimonialTrack.style.transition =
      "none";

      testimonialIndex = 0;

      testimonialTrack.style.transform =
      `translateX(0px)`;

    }, 600);

  }

}

/* AUTO LOOP */

setInterval(moveTestimonials, 3000);

/* RESIZE */

window.addEventListener("resize", () => {

  testimonialTrack.style.transition =
  "none";

  testimonialIndex = 0;

  testimonialTrack.style.transform =
  `translateX(0px)`;

});