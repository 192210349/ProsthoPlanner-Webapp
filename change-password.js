// Toggle visibility
function toggle(id){
  let input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// Form validation
document.getElementById("passwordForm").addEventListener("submit", function(e){
  e.preventDefault();

  let newPass = document.getElementById("newPass").value;
  let confirmPass = document.getElementById("confirmPass").value;

  if(newPass !== confirmPass){
    alert("Passwords do not match");
    return;
  }

  alert("Password Updated Successfully");
  window.location.href = "profile.html";
});