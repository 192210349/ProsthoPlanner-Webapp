const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");

if (togglePassword && passwordInput) {
  togglePassword.addEventListener("click", function () {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    this.innerHTML = isHidden
      ? '<i class="bi bi-eye-slash-fill"></i>'
      : '<i class="bi bi-eye-fill"></i>';
  });
}

function markError(input) {
  const wrapper = input.closest(".premium-input-wrap");
  if (wrapper) wrapper.classList.add("input-error");
}

function clearError(input) {
  const wrapper = input.closest(".premium-input-wrap");
  if (wrapper) wrapper.classList.remove("input-error");
}

if (emailInput) {
  emailInput.addEventListener("input", () => clearError(emailInput));
}

if (passwordInput) {
  passwordInput.addEventListener("input", () => clearError(passwordInput));
}

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    if (!emailInput.value.trim()) {
      markError(emailInput);
      isValid = false;
    } else {
      clearError(emailInput);
    }

    if (!passwordInput.value.trim()) {
      markError(passwordInput);
      isValid = false;
    } else {
      clearError(passwordInput);
    }

    if (isValid) {
      window.location.href = "dashboard.html";
    }
  });
}