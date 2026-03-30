function completeWeek(week) {

  if (week === 1) {
    document.getElementById("week2").classList.remove("locked");
    document.getElementById("btn2").disabled = false;
  }

  if (week === 2) {
    document.getElementById("week3").classList.remove("locked");
    document.getElementById("btn3").disabled = false;
  }

  if (week === 3) {
    alert("Treatment Plan Completed Successfully");
  }

}