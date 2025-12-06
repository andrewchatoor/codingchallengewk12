// JavaScript moved from inline in index.html
let slideIndex = 1;
const AUTO_ADVANCE_MS = 5000; // change this to alter auto-advance speed (ms)
let slideInterval;

function startAutoAdvance() {
  // Start auto-advance if not already running
  stopAutoAdvance();
  slideInterval = setInterval(function() { plusSlides(1); }, AUTO_ADVANCE_MS);
}

function stopAutoAdvance() {
  if (slideInterval) {
    clearInterval(slideInterval);
    slideInterval = null;
  }
}

function resetAutoAdvance() {
  stopAutoAdvance();
  startAutoAdvance();
}

showSlides(slideIndex);
startAutoAdvance();

function plusSlides(n) {
  showSlides(slideIndex += n);
  resetAutoAdvance();
}

function currentSlide(n) {
  showSlides(slideIndex = n);
  resetAutoAdvance();
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("demo");
  let captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
  captionText.innerHTML = dots[slideIndex-1].alt;
}
