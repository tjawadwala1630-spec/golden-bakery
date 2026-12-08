// Mobile menu
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("navlinks");
if (menuButton !== null && navLinks !== null) {
    menuButton.classList.add("ready");
    navLinks.classList.add("menu-hidden");
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("menu-hidden");
        if (navLinks.classList.contains("menu-hidden")) {
            menuButton.textContent = "Menu";
        } else {
            menuButton.textContent = "Close";
        }
    });
}

// Homepage slider
const slides = document.querySelectorAll(".slide");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const pauseButton = document.getElementById("pause-button");
const slideCount = document.getElementById("slide-count");
let slideIndex = 0;
let paused = false;
function showSlide() {
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.add("hidden");
    }
    slides[slideIndex].classList.remove("hidden");
    slideCount.textContent = `${slideIndex + 1} / ${slides.length}`;
}
function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide();
}
if (slides.length !== 0) {
    showSlide();
    nextButton.addEventListener("click", nextSlide);
    previousButton.addEventListener("click", function () {
        slideIndex = (slideIndex - 1 + slides.length) % slides.length;
        showSlide();
    });
    pauseButton.addEventListener("click", function () {
        if (paused === false) {
            paused = true;
            pauseButton.textContent = "Play";
        } else {
            paused = false;
            pauseButton.textContent = "Pause";
        }
    });
    setInterval(function () {
        if (paused === false) {
            nextSlide();
        }
    }, 5000);
}

// Product category filtering
const filterButtons = document.querySelectorAll(".filter-button");
const products = document.querySelectorAll(".product");
const productCount = document.getElementById("product-count");
function filterProducts(category) {
    let visibleProducts = 0;
    for (let i = 0; i < products.length; i++) {
        if (category === "all" || products[i].classList.contains(category)) {
            products[i].classList.remove("hidden");
            visibleProducts++;
        } else {
            products[i].classList.add("hidden");
        }
    }
    productCount.textContent = `Showing ${visibleProducts} products`;
}
if (productCount !== null) {
    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function (e) {
            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");
            }
            e.currentTarget.classList.add("active");
            filterProducts(e.currentTarget.getAttribute("value"));
        });
    }
}
