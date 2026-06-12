console.log("Index JS Loaded");

// =========================
// MOBILE MENU
// =========================

const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const mobileMenu = document.querySelector(".mobile-menu");

if(menuBtn && mobileMenu){

    menuBtn.addEventListener("click", () => {
        mobileMenu.classList.add("active");
    });

}

if(closeBtn && mobileMenu){

    closeBtn.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
    });

}

// =========================
// MOBILE DROPDOWN
// =========================

const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdown = document.querySelector(".dropdown");

if(dropdownBtn && dropdown){

    dropdownBtn.addEventListener("click", () => {
        dropdown.classList.toggle("active");
    });

}

// =========================
// HERO VIDEO SLIDER
// =========================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let current = 0;

function changeSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove("active");
    });

    dots.forEach(dot=>{
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    current = index;
}

if(slides.length > 0 && dots.length > 0){

    dots.forEach((dot,index)=>{

        dot.addEventListener("click",()=>{
            changeSlide(index);
        });

    });

    setInterval(()=>{

        current++;

        if(current >= slides.length){
            current = 0;
        }

        changeSlide(current);

    },5000);

}

// =========================
// ADD TO CART
// =========================

window.addToCart = function(name, price, image){

    let cart = JSON.parse(localStorage.getItem("cart"));

    if(!Array.isArray(cart)){
        cart = [];
    }

    let existing = cart.find(item => item.name === name);

    if(existing){
        existing.qty += 1;
    }else{
        cart.push({
            name: name,
            price: price,
            image: image,
            qty: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

     
}
// =========================
// CART COUNT
// =========================

function updateCartCount(){

    let cart = JSON.parse(localStorage.getItem("cart"));

    if(!Array.isArray(cart)){
        cart = [];
    }

    let total = 0;

    cart.forEach(item=>{
        total += item.qty;
    });

    let cartCount = document.getElementById("cart-count");

    if(cartCount){
        cartCount.textContent = total;
    }
}

// =========================
// SEARCH BAR
// =========================

const searchInput = document.querySelector(".search-box input");

if (searchInput) {
    searchInput.addEventListener("keydown", function (e) {

        if (e.key === "Enter") {

            const value = this.value.trim().toLowerCase();

            if (!value) return;

            // Save search keyword globally
            localStorage.setItem("searchQuery", value);

            // Decide where to go (like Flipkart)
            if (
                value.includes("mobile") ||
                value.includes("oppo") ||
                value.includes("samsung") ||
                value.includes("iphone") ||
                value.includes("vivo")
            ) {
                window.location.href = "mobiles.html";
            }

            else if (
                value.includes("shirt") ||
                value.includes("dress") ||
                value.includes("sneakers") ||
                value.includes("handbag") ||
                value.includes("fashion")
            ) {
                window.location.href = "fashion.html";
            }

            else if (
                value.includes("tv") ||
                value.includes("laptop") ||
                value.includes("smartwatch") ||
                value.includes("headphone") ||
                value.includes("electronics")
            ) {
                window.location.href = "electronics.html";
            }

            else if (
                value.includes("sofa") ||
                value.includes("chair") ||
                value.includes("dining table set") ||
                value.includes("bed") ||
                value.includes("furniture")
            ) {
                window.location.href = "furniture.html";
            }

            else {
                window.location.href = "index.html";
            }
        }
    });
}




document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
});

if(!localStorage.getItem("cart")){
    localStorage.setItem("cart", JSON.stringify([]));
}


AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

window.addEventListener("scroll", function () {
    let header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

document.addEventListener("DOMContentLoaded", function () {

    handleNewsletterForm(".newsletter");            // footer newsletter
    handleNewsletterForm(".blog-newsletter form");   // blog newsletter

});

// =========================
// UNIVERSAL NEWSLETTER HANDLER
// =========================

function handleNewsletterForm(selector) {
    const form = document.querySelector(selector);

    if (!form) return;

    const emailInput = form.querySelector("input[type='email']");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = emailInput.value.trim();

        // Email regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Empty check
        if (email === "") {
            alert("⚠ Please enter your email!");
            emailInput.focus();
            return;
        }

        // Format check
        if (!emailRegex.test(email)) {
            alert("⚠ Please enter a valid email address!");
            emailInput.focus();
            return;
        }

        alert("🎉 Subscribed successfully!");

        form.reset();

        // Redirect (optional – remove if not needed everywhere)
        setTimeout(() => {
            window.location.href = "404.html";
        }, 1200);
    });
}


window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");

    // smooth delay for premium feel
    setTimeout(() => {
        preloader.classList.add("hide");
    }, 1200);

    // remove completely after fade out
    setTimeout(() => {
        preloader.style.display = "none";
    }, 2000);
});