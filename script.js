function togglePassword(id, el) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
  el.textContent = input.type === "password" ? "👁️" : "🙈";
}

document.getElementById("registerForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const pass = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  if (pass !== confirm) {
    alert("❌ Passwords do not match!");
    return;
  }
  if (pass.length < 6) {
    alert("⚠️ Password must be at least 6 characters long.");
    return;
  }
  alert("✅ Registration successful! Welcome to ApexPlanet 🌍");
  this.reset();
});

document.getElementById("loginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const pass = document.getElementById("loginPassword").value;
  if (!email || !pass) {
    alert("⚠️ Please fill in all fields!");
    return;
  }
  alert("🔐 Login successful! Welcome back to ApexPlanet 🚀");
  this.reset();
});
