const layout = require("./layout");

function login() {
  const page = `
    <h1>Login</h1>
    <form id="loginForm" class="form-box">
      <label>Username</label>
      <input type="text" name="username" required>
      <label>Password</label>
      <input type="password" name="password" required>
      <p id="errorMessage" class="error"></p>
      <button class="button" type="submit">Login</button>
    </form>
    <p>Don't have an account? <a href="/register">Register here</a></p>
  `;

  const script = `
    <script>
      document.getElementById("loginForm").addEventListener("submit", async function (event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const userData = Object.fromEntries(formData.entries());
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData)
        });
        const result = await response.json();
        if (response.ok) {
          window.location.href = "/";
        } else {
          document.getElementById("errorMessage").textContent = result.message;
        }
      });
    </script>
  `;

  return layout("Login", page, null, script);
}

module.exports = login;
