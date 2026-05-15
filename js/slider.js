const slidesContainer = document.getElementById("slides");

const slides = document.querySelectorAll(".slide");

const nextBtn = document.getElementById("next");

const prevBtn = document.getElementById("prev");


// CLONE FIRST & LAST

const firstClone = slides[0].cloneNode(true);

const lastClone = slides[slides.length - 1].cloneNode(true);


// ADD CLONES

slidesContainer.appendChild(firstClone);

slidesContainer.insertBefore(lastClone, slides[0]);


// ALL SLIDES

const allSlides = document.querySelectorAll(".slide");

let index = 1;

let isMoving = false;

const slideWidth = 100;


// INITIAL POSITION

slidesContainer.style.transform =
`translateX(-${slideWidth * index}%)`;


// UPDATE FUNCTION

function updateSlider(){

  isMoving = true;

  slidesContainer.style.transition =
  "transform 0.5s ease-in-out";

  slidesContainer.style.transform =
  `translateX(-${slideWidth * index}%)`;

}


// NEXT BUTTON

nextBtn.addEventListener("click", () => {

  if(isMoving) return;

  index++;

  updateSlider();

});


// PREV BUTTON

prevBtn.addEventListener("click", () => {

  if(isMoving) return;

  index--;

  updateSlider();

});


// AUTO SLIDER

let autoSlide = setInterval(() => {

  if(!isMoving){

    index++;

    updateSlider();

  }

}, 4000);


// LOOP FIX

slidesContainer.addEventListener("transitionend", () => {

  // IF FIRST CLONE

  if(allSlides[index].isSameNode(firstClone)){

    slidesContainer.style.transition = "none";

    index = 1;

    slidesContainer.style.transform =
    `translateX(-${slideWidth * index}%)`;

  }

  // IF LAST CLONE

  if(allSlides[index].isSameNode(lastClone)){

    slidesContainer.style.transition = "none";

    index = allSlides.length - 2;

    slidesContainer.style.transform =
    `translateX(-${slideWidth * index}%)`;

  }

  isMoving = false;

});


// PAUSE ON HOVER

const slider = document.querySelector(".slider");

slider.addEventListener("mouseenter", () => {

  clearInterval(autoSlide);

});

slider.addEventListener("mouseleave", () => {

  autoSlide = setInterval(() => {

    if(!isMoving){

      index++;

      updateSlider();

    }

  }, 4000);

});