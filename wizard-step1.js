document.getElementById("form1").addEventListener("submit",function(e){
  e.preventDefault();

  const data={
    name:document.getElementById("name").value,
    age:document.getElementById("age").value,
    gender:document.getElementById("gender").value,
    patientId:document.getElementById("patientId").value
  };

  localStorage.setItem("caseData",JSON.stringify(data));

  window.location.href="wizard-step2.html";
});