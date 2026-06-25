/* ==========================================
   LOADING SCREEN
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1200);

});


/* ==========================================
   STICKY NAVBAR
========================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.classList.add("sticky");

    } else {

        navbar.classList.remove("sticky");

    }

});


/* ==========================================
   SCROLL PROGRESS BAR
========================================== */

window.addEventListener("scroll", () => {

    const winScroll = document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrolled = (winScroll / height) * 100;

    document.getElementById("progress-bar").style.width = scrolled + "%";

});


/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".counter");

const speed = 150;

const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.dataset.target;

        const updateCounter = () => {

            const count = +counter.innerText;

            const increment = target / speed;

            if (count < target) {

                counter.innerText = Math.ceil(count + increment);

                setTimeout(updateCounter, 15);

            }

            else {

                counter.innerText = target + "+";

            }

        };

        updateCounter();

    });

};

const statsSection = document.querySelector(".stats");

let counterStarted = false;

window.addEventListener("scroll", () => {

    if (

        !counterStarted &&

        window.scrollY >

        statsSection.offsetTop - window.innerHeight + 150

    ) {

        startCounter();

        counterStarted = true;

    }

});


/* ==========================================
   TESTIMONIAL SLIDER
========================================== */

const testimonials = document.querySelectorAll(".testimonial");

let currentSlide = 0;

function showSlide(index) {

    testimonials.forEach(slide => {

        slide.classList.remove("active");

    });

    testimonials[index].classList.add("active");

}

setInterval(() => {

    currentSlide++;

    if (currentSlide >= testimonials.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}, 4000);


/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ==========================================
   CONTACT FORM
========================================== */

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input => {

        if (input.value.trim() === "") {

            valid = false;

            input.style.border = "2px solid red";

        }

        else {

            input.style.border = "2px solid #22c55e";

        }

    });

    if (!valid) {

        alert("Please fill all fields.");

        return;

    }

    alert("Thank you! Your message has been sent successfully.");

    form.reset();

    inputs.forEach(input => {

        input.style.border = "none";

    });

});


/* ==========================================
   ACTIVE NAV LINK
========================================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   HERO TYPING EFFECT
========================================== */

const heroTitle = document.querySelector(".hero-content h1");

const texts = [

    "Transform Your Body",

    "Become Stronger",

    "Push Beyond Limits",

    "Train Like A Champion"

];

let textIndex = 0;

let charIndex = 0;

let deleting = false;

function typeEffect() {

    const currentText = texts[textIndex];

    if (!deleting) {

        heroTitle.innerHTML = currentText.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentText.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    }

    else {

        heroTitle.innerHTML = currentText.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= texts.length)

                textIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);

}

typeEffect();


/* ==========================================
   IMAGE HOVER ZOOM
========================================== */

const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.08)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});


/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        const x = e.clientX - this.offsetLeft;

        const y = e.clientY - this.offsetTop;

        ripple.style.left = `${x}px`;

        ripple.style.top = `${y}px`;

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log(

`
==========================================
      IRONHUB FITNESS CLUB
 Professional Gym Landing Page
 Developed using HTML CSS JavaScript
==========================================
`

);