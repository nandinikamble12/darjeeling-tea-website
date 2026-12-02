let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide() {
    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");
}

setInterval(showSlide, 3000);



let n = 10;

for(let i = 0; i<= 10; i++){
   
 console.log(i);
}