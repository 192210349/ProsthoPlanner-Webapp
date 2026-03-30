function openModal() {
  document.getElementById("noteModal").classList.add("show");
}

function closeModal() {
  document.getElementById("noteModal").classList.remove("show");
}

function saveNote() {

  let title = document.getElementById("noteTitle").value;
  let text = document.getElementById("noteText").value;

  if (!title || !text) {
    alert("Fill all fields");
    return;
  }

  let timeline = document.querySelector(".timeline");

  let item = document.createElement("div");
  item.className = "timeline-item";

  item.innerHTML = `
    <div class="timeline-dot"></div>
    <div class="timeline-card">
      <h5>${title}</h5>
      <p>${text}</p>
      <span>${new Date().toLocaleString()}</span>
    </div>
  `;

  timeline.prepend(item);

  closeModal();
}