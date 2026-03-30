/* ================================
   PROFILE OVERVIEW - ADVANCED JS
================================ */

/* LOAD PROFILE DATA */
document.addEventListener("DOMContentLoaded", () => {
    loadProfileData();
    animateCards();
});

/* ================================
   LOAD DATA FROM STORAGE
================================ */
function loadProfileData() {

    let profile = JSON.parse(localStorage.getItem("doctorProfile"));

    if (profile) {
        document.querySelector(".profile-left h4").innerText = profile.name || "Dr. User";
        document.querySelector(".profile-left p").innerText =
            `${profile.specialization || "Specialist"} • ${profile.clinic || "Clinic Name"}`;
    }

    let stats = JSON.parse(localStorage.getItem("dashboardStats"));

    if (stats) {
        updateStats(stats);
    }
}

/* ================================
   UPDATE STATS
================================ */
function updateStats(stats) {

    let statCards = document.querySelectorAll(".stat-card h3");

    if (statCards.length >= 4) {
        statCards[0].innerText = stats.patients || 0;
        statCards[1].innerText = stats.cases || 0;
        statCards[2].innerText = stats.reports || 0;
        statCards[3].innerText = stats.success + "%" || "0%";
    }
}

/* ================================
   CARD ANIMATION (ON LOAD)
================================ */
function animateCards() {
    let cards = document.querySelectorAll(".stat-card, .menu-card");

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {
            card.style.transition = "all 0.4s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 120);
    });
}

/* ================================
   MENU CLICK HANDLING
================================ */
document.querySelectorAll(".menu-card").forEach(card => {
    card.addEventListener("click", function (e) {

        let text = this.innerText.trim();

        /* LOGOUT */
        if (text === "Logout") {
            e.preventDefault();
            confirmLogout();
        }

        /* DELETE ACCOUNT */
        if (text === "Delete Account") {
            e.preventDefault();
            confirmDelete();
        }
    });
});

/* ================================
   LOGOUT CONFIRMATION
================================ */
function confirmLogout() {

    let confirmBox = confirm("Are you sure you want to logout?");

    if (confirmBox) {
        localStorage.removeItem("doctorProfile");
        localStorage.removeItem("dashboardStats");

        window.location.href = "login.html";
    }
}

/* ================================
   DELETE ACCOUNT CONFIRMATION
================================ */
function confirmDelete() {

    let confirmBox = confirm("This will permanently delete your account. Continue?");

    if (confirmBox) {

        localStorage.clear();

        alert("Account deleted successfully.");

        window.location.href = "welcome.html";
    }
}

/* ================================
   HOVER INTERACTION EFFECT
================================ */
document.querySelectorAll(".menu-card").forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });

});

/* ================================
   PROFILE IMAGE CLICK (FUTURE)
================================ */
document.querySelector(".avatar").addEventListener("click", () => {
    alert("Profile image upload feature coming soon!");
});

/* ================================
   QUICK NAVIGATION (OPTIONAL)
================================ */
function goToDashboard() {
    window.location.href = "dashboard.html";
}

/* ================================
   DEBUG MODE (FOR DEV)
================================ */
console.log("Profile Overview Loaded Successfully");