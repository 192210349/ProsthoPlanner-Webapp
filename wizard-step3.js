// Navigate to next step
function goNext() {
  try {
    let data = {
      hb: document.getElementById("hb").value || "",
      wbc: document.getElementById("wbc").value || "",
      platelet: document.getElementById("platelet").value || "",
      sugar: document.getElementById("sugar").value || "",
      notes: document.getElementById("notes").value || ""
    };

    // Save to localStorage
    localStorage.setItem("step3Data", JSON.stringify(data));
    
    // Navigate
    setTimeout(function() {
      window.location.href = "wizard-step4.html";
    }, 100);
  } catch(error) {
    console.error("Error:", error);
    alert("Error saving data. Please try again.");
  }
}

// Alternative: Direct button event listener
document.addEventListener("DOMContentLoaded", function() {
  let continueBtn = document.querySelector(".btn-next");
  if (continueBtn) {
    continueBtn.addEventListener("click", function(e) {
      e.preventDefault();
      goNext();
    });
  }
});