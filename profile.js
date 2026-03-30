// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  if(confirm("Are you sure you want to logout?")){
    window.location.href = "login.html";
  }
});

// Delete Account
document.getElementById("deleteBtn").addEventListener("click", () => {
  if(confirm("This action is irreversible. Delete account?")){
    window.location.href = "welcome.html";
  }
});