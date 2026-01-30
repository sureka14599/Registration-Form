document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  clearErrors();

  if (name === "") {
    showError("nameError", "Name is required");
    isValid = false;
  }

  if (email === "") {
    showError("emailError", "Email is required");
    isValid = false;
  } else if (!validateEmail(email)) {
    showError("emailError", "Invalid email format");
    isValid = false;
  }

  if (password === "") {
    showError("passwordError", "Password is required");
    isValid = false;
  }

  if (confirmPassword === "") {
    showError("confirmPasswordError", "Confirm password is required");
    isValid = false;
  } else if (password !== confirmPassword) {
    showError("confirmPasswordError", "Passwords do not match");
    isValid = false;
  }

  if (isValid) {
    alert("Registration Successful!");
    document.getElementById("registerForm").reset();
  }
});

function showError(id, message) {
  document.getElementById(id).innerText = message;
}

function clearErrors() {
  document.querySelectorAll(".error-text").forEach(el => el.innerText = "");
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
