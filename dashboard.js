const menuToggleBtn = document.getElementById("menuToggleBtn");
const sidebar = document.getElementById("sidebar");
const mobileSidebarOverlay = document.getElementById("mobileSidebarOverlay");
const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");

function openSidebar() {
  if (sidebar) sidebar.classList.add("show");
  if (mobileSidebarOverlay) mobileSidebarOverlay.classList.add("show");
}

function closeSidebar() {
  if (sidebar) sidebar.classList.remove("show");
  if (mobileSidebarOverlay) mobileSidebarOverlay.classList.remove("show");
}

if (menuToggleBtn) {
  menuToggleBtn.addEventListener("click", openSidebar);
}

if (sidebarCloseBtn) {
  sidebarCloseBtn.addEventListener("click", closeSidebar);
}

if (mobileSidebarOverlay) {
  mobileSidebarOverlay.addEventListener("click", closeSidebar);
}

window.addEventListener("resize", function () {
  if (window.innerWidth > 991) {
    closeSidebar();
  }
});