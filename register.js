const registerForm = document.getElementById("registerForm");
const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

const fullName = document.getElementById("fullName");
const doctorId = document.getElementById("doctorId");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const clinicName = document.getElementById("clinicName");
const specialization = document.getElementById("specialization");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const agreeTerms = document.getElementById("agreeTerms");

function toggleVisibility(input, button) {
  if (!input || !button) return;

  button.addEventListener("click", function () {
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    this.innerHTML = hidden
      ? '<i class="bi bi-eye-slash-fill"></i>'
      : '<i class="bi bi-eye-fill"></i>';
  });
}

toggleVisibility(password, togglePassword);
toggleVisibility(confirmPassword, toggleConfirmPassword);

function markError(input) {
  const wrap = input.closest(".premium-input-wrap");
  if (wrap) wrap.classList.add("input-error");
}

function clearError(input) {
  const wrap = input.closest(".premium-input-wrap");
  if (wrap) wrap.classList.remove("input-error");
}

[
  fullName,
  doctorId,
  email,
  phone,
  clinicName,
  specialization,
  password,
  confirmPassword
].forEach((field) => {
  if (field) {
    field.addEventListener("input", () => clearError(field));
    field.addEventListener("change", () => clearError(field));
  }
});

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    const fields = [
      fullName,
      doctorId,
      email,
      phone,
      clinicName,
      specialization,
      password,
      confirmPassword
    ];

    fields.forEach((field) => {
      if (!field.value.trim()) {
        markError(field);
        isValid = false;
      } else {
        clearError(field);
      }
    });

    if (password.value.trim() && confirmPassword.value.trim() && password.value !== confirmPassword.value) {
      markError(password);
      markError(confirmPassword);
      isValid = false;
      alert("Password and Confirm Password must match.");
    }

    if (!agreeTerms.checked) {
      isValid = false;
      alert("Please confirm the provided information before continuing.");
    }

    if (isValid) {
      window.location.href = "login.html";
    }
  });
}