/* LOAD ALL STEP DATA */
document.addEventListener("DOMContentLoaded", () => {
  loadSummary("step1Data", "patientSummary");
  loadSummary("step2Data", "medicalSummary");
  loadSummary("step3Data", "bloodSummary");
  loadSummary("step4Data", "imagingSummary");
  loadSummary("step5Data", "planSummary");
});

/* FUNCTION TO LOAD DATA */
function loadSummary(storageKey, elementId) {
  let data = JSON.parse(localStorage.getItem(storageKey));

  if (!data) {
    document.getElementById(elementId).innerText = "No data available";
    return;
  }

  let text = "";
  for (let key in data) {
    text += `${key}: ${data[key]} \n`;
  }

  document.getElementById(elementId).innerText = text;
}

/* RUN AI ANALYSIS */
function runAnalysis() {
  window.location.href = "ai-dashboard.html";
}