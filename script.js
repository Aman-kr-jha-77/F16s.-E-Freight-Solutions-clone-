
let slides = document.querySelectorAll(".card-slide");






const dataTransmitted = document.getElementById('dataTransmitted');
const affiliations = document.getElementById('affiliations');
let hasAnimated = false;

document.addEventListener("scroll", function () {
    if (window.scrollY >= 2000 && !hasAnimated) {
        hasAnimated = true;

        let affiliationsCount = 0;
        const affiliationsInterval = setInterval(() => {
            affiliationsCount += 1;

            if (affiliationsCount >= 100) {
                affiliations.textContent = "100+";
                clearInterval(affiliationsInterval);
            } else {
                affiliations.textContent = affiliationsCount + "+";
            }
        }, 100);
        let dataCount = 0;
        const interval = setInterval(() => {
            dataCount += 100;

            if (dataCount >= 10000) {
                dataTransmitted.textContent = "10000+";
                clearInterval(interval);
            } else {
                dataTransmitted.textContent = dataCount + "+";
            }
        }, 100);
    }
});


function bringToFront(index) {
      
        slides.forEach((slide, i) => {
                slide.classList.remove("slide-0", "slide-1", "slide-2");
        });

        // Calculate new order based on clicked index
        if (index === 0) {
                slides[0].classList.add("slide-0");
                slides[1].classList.add("slide-1");
                slides[2].classList.add("slide-2");
        } else if (index === 1) {
                slides[1].classList.add("slide-0");
                slides[2].classList.add("slide-1");
                slides[0].classList.add("slide-2");
        } else {
                slides[2].classList.add("slide-0");
                slides[0].classList.add("slide-1");
                slides[1].classList.add("slide-2");
        }
}


