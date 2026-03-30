document.getElementById("form2").addEventListener("submit",function(e){
  e.preventDefault();

  let data=JSON.parse(localStorage.getItem("caseData")) || {};

  data.diabetes=document.getElementById("diabetes").checked;
  data.bp=document.getElementById("bp").checked;
  data.smoking=document.getElementById("smoking").checked;

  localStorage.setItem("caseData",JSON.stringify(data));

  window.location.href="wizard-step3.html";
});