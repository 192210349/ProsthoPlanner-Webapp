document.getElementById("profileForm").addEventListener("submit", function(e){
  e.preventDefault();

  alert("Profile Updated Successfully");

  window.location.href = "profile.html";
});