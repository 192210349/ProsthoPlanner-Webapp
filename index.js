// AOS Initialization
AOS.init({
    duration: 1000,
    once: true
});

// Navbar background on scroll
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".custom-navbar");
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(16, 35, 56, 0.92)";
        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
    } else {
        navbar.style.background = "rgba(26, 51, 82, 0.82)";
        navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
    }
});