function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, function (character) {
    const characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return characters[character];
  });
}

function navbar(user) {
  let links = `<a href="/">All articles</a>`;

  if (user) {
    links += `
      <a href="/my-articles">My articles</a>
      <a href="/article/new">Write article</a>
      <span class="welcome">Hello, ${escapeHtml(user.username)}</span>
      <button id="logoutButton" class="text-button">Logout</button>
    `;
  } else {
    links += `
      <a href="/login">Login</a>
      <a class="button small-button" href="/register">Register</a>
    `;
  }

  return `
    <header class="navbar">
      <a class="logo" href="/">My Blog</a>
      <nav>${links}</nav>
    </header>
    <script>
      const logoutButton = document.getElementById("logoutButton");
      if (logoutButton) {
        logoutButton.addEventListener("click", async function () {
          await fetch("/api/auth/logout", { method: "POST" });
          window.location.href = "/";
        });
      }
    </script>
  `;
}

module.exports = { navbar, escapeHtml };
