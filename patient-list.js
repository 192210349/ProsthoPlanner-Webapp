const menuToggleBtn = document.getElementById("menuToggleBtn");
const sidebar = document.getElementById("sidebar");
const mobileSidebarOverlay = document.getElementById("mobileSidebarOverlay");
const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");

const searchInput = document.getElementById("patientSearch");
const filterChips = document.querySelectorAll(".filter-chip");
const patientCards = document.querySelectorAll(".patient-card");

function openSidebar() {
  if (sidebar) sidebar.classList.add("show");
  if (mobileSidebarOverlay) mobileSidebarOverlay.classList.add("show");
}

function closeSidebar() {
  if (sidebar) sidebar.classList.remove("show");
  if (mobileSidebarOverlay) mobileSidebarOverlay.classList.remove("show");
}

if (menuToggleBtn) menuToggleBtn.addEventListener("click", openSidebar);
if (sidebarCloseBtn) sidebarCloseBtn.addEventListener("click", closeSidebar);
if (mobileSidebarOverlay) mobileSidebarOverlay.addEventListener("click", closeSidebar);

window.addEventListener("resize", function () {
  if (window.innerWidth > 991) closeSidebar();
});

let activeFilter = "all";

function applyFilters() {
  const searchValue = searchInput ? searchInput.value.trim().toLowerCase() : "";

  patientCards.forEach((card) => {
    const name = (card.dataset.name || "").toLowerCase();
    const status = card.dataset.status || "";

    const matchesSearch = name.includes(searchValue);
    const matchesFilter = activeFilter === "all" || status === activeFilter;

    card.style.display = matchesSearch && matchesFilter ? "block" : "none";
  });
}

if (searchInput) {
  searchInput.addEventListener("input", applyFilters);
}

filterChips.forEach((chip) => {
  chip.addEventListener("click", function () {
    filterChips.forEach((item) => item.classList.remove("active"));
    this.classList.add("active");
    activeFilter = this.dataset.filter;
    applyFilters();
  });
});