const emailStepForm = document.getElementById("emailStepForm");
const otpStepForm = document.getElementById("otpStepForm");
const resetStepForm = document.getElementById("resetStepForm");
const successBox = document.getElementById("successBox");

const recoveryEmail = document.getElementById("recoveryEmail");
const newPassword = document.getElementById("newPassword");
const confirmNewPassword = document.getElementById("confirmNewPassword");

const toggleNewPassword = document.getElementById("toggleNewPassword");
const toggleConfirmNewPassword = document.getElementById("toggleConfirmNewPassword");

const backToEmail = document.getElementById("backToEmail");
const backToOtp = document.getElementById("backToOtp");
const resendCodeBtn = document.getElementById("resendCodeBtn");

const otpInputs = document.querySelectorAll(".otp-input");
const maskedEmailText = document.getElementById("maskedEmailText");
const progressSteps = document.querySelectorAll(".progress-step");
const topSteps = document.querySelectorAll(".top-step");

function showSection(sectionToShow) {
  [emailStepForm, otpStepForm, resetStepForm, successBox].forEach((section) => {
    section.classList.add("d-none");
  });
  sectionToShow.classList.remove("d-none");
}

function updateStepUI(currentStep) {
  progressSteps.forEach((step) => {
    const stepNumber = Number(step.dataset.step);
    step.classList.remove("active", "completed");

    if (stepNumber < currentStep) {
      step.classList.add("completed");
    } else if (stepNumber === currentStep) {
      step.classList.add("active");
    }
  });

  topSteps.forEach((step) => {
    const stepNumber = Number(step.dataset.step);
    step.classList.remove("active", "completed");

    if (stepNumber < currentStep) {
      step.classList.add("completed");
    } else if (stepNumber === currentStep) {
      step.classList.add("active");
    }
  });
}

function markError(input) {
  const wrap = input.closest(".premium-input-wrap");
  if (wrap) wrap.classList.add("input-error");
}

function clearError(input) {
  const wrap = input.closest(".premium-input-wrap");
  if (wrap) wrap.classList.remove("input-error");
}

function clearOtpErrors() {
  otpInputs.forEach((input) => input.classList.remove("otp-error"));
}

function maskEmail(email) {
  if (!email || !email.includes("@")) return "Code sent to your registered email";
  const [name, domain] = email.split("@");
  const visible = name.length > 2 ? name.slice(0, 2) : name.slice(0, 1);
  return `${visible}${"*".repeat(Math.max(name.length - visible.length, 3))}@${domain}`;
}

function togglePasswordVisibility(input, button) {
  if (!input || !button) return;
  button.addEventListener("click", function () {
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    this.innerHTML = hidden
      ? '<i class="bi bi-eye-slash-fill"></i>'
      : '<i class="bi bi-eye-fill"></i>';
  });
}

togglePasswordVisibility(newPassword, toggleNewPassword);
togglePasswordVisibility(confirmNewPassword, toggleConfirmNewPassword);

if (recoveryEmail) {
  recoveryEmail.addEventListener("input", () => clearError(recoveryEmail));
}

if (newPassword) {
  newPassword.addEventListener("input", () => clearError(newPassword));
}

if (confirmNewPassword) {
  confirmNewPassword.addEventListener("input", () => clearError(confirmNewPassword));
}

if (emailStepForm) {
  emailStepForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!recoveryEmail.value.trim()) {
      markError(recoveryEmail);
      return;
    }

    clearError(recoveryEmail);
    maskedEmailText.textContent = `Code sent to ${maskEmail(recoveryEmail.value.trim())}`;
    showSection(otpStepForm);
    updateStepUI(2);

    if (otpInputs.length > 0) {
      otpInputs[0].focus();
    }
  });
}

otpInputs.forEach((input, index) => {
  input.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "").slice(0, 1);
    this.classList.remove("otp-error");

    if (this.value && index < otpInputs.length - 1) {
      otpInputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Backspace" && !this.value && index > 0) {
      otpInputs[index - 1].focus();
    }
  });

  input.addEventListener("paste", function (e) {
    e.preventDefault();
    const pasted = (e.clipboardData || window.clipboardData)
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, otpInputs.length);

    pasted.split("").forEach((char, i) => {
      if (otpInputs[i]) otpInputs[i].value = char;
    });

    const nextIndex = Math.min(pasted.length, otpInputs.length - 1);
    otpInputs[nextIndex]?.focus();
  });
});

if (otpStepForm) {
  otpStepForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let otpValue = "";
    clearOtpErrors();

    otpInputs.forEach((input) => {
      otpValue += input.value.trim();
    });

    if (otpValue.length !== 6) {
      otpInputs.forEach((input) => {
        if (!input.value.trim()) input.classList.add("otp-error");
      });
      return;
    }

    showSection(resetStepForm);
    updateStepUI(3);
  });
}

if (backToEmail) {
  backToEmail.addEventListener("click", function () {
    showSection(emailStepForm);
    updateStepUI(1);
  });
}

if (backToOtp) {
  backToOtp.addEventListener("click", function () {
    showSection(otpStepForm);
    updateStepUI(2);
  });
}

if (resendCodeBtn) {
  resendCodeBtn.addEventListener("click", function () {
    clearOtpErrors();
    otpInputs.forEach((input) => (input.value = ""));
    if (otpInputs.length > 0) otpInputs[0].focus();
    alert("A new verification code has been issued.");
  });
}

if (resetStepForm) {
  resetStepForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    if (!newPassword.value.trim()) {
      markError(newPassword);
      valid = false;
    } else {
      clearError(newPassword);
    }

    if (!confirmNewPassword.value.trim()) {
      markError(confirmNewPassword);
      valid = false;
    } else {
      clearError(confirmNewPassword);
    }

    if (!valid) return;

    if (newPassword.value !== confirmNewPassword.value) {
      markError(newPassword);
      markError(confirmNewPassword);
      return;
    }

    showSection(successBox);
    topSteps.forEach((step) => {
      step.classList.remove("active");
      step.classList.add("completed");
    });
    progressSteps.forEach((step) => {
      step.classList.remove("active");
      step.classList.add("completed");
    });
  });
}

updateStepUI(1);