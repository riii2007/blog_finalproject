const layout = require("./layout");

function register() {
  const page = `
    <h1>Register</h1>
    <form id="registerForm" class="form-box">
      <label>Username</label>
      <input type="text" name="username" required>
      <label>Password (at least 6 characters)</label>
      <input type="password" name="password" minlength="6" required>
      <p id="errorMessage" class="error"></p>
      <button class="button" type="submit">Create Account</button>
    </form>
    <p>Already registered? <a href="/login">Login here</a></p>
  `;

  const script = `
    <script>
      document.getElementById("registerForm").addEventListener("submit", async function (event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const userData = Object.fromEntries(formData.entries());
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData)
        });
        const result = await response.json();
        if (response.ok) {
          window.location.href = "/login";
        } else {
          document.getElementById("errorMessage").textContent = result.message;
        }
      });
    </script>
  `;

  return layout("Register", page, null, script);
}

module.exports = register;
