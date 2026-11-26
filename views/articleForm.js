const layout = require("./layout");
const { escapeHtml } = require("./navbar");

function articleForm(user, article = null) {
  const isEditing = article !== null;
  const heading = isEditing ? "Edit Article" : "Write New Article";
  const title = isEditing ? escapeHtml(article.title) : "";
  const content = isEditing ? escapeHtml(article.content) : "";
  const apiUrl = isEditing ? "/api/articles/" + article._id : "/api/articles";
  const method = isEditing ? "PUT" : "POST";

  const page = `
    <h1>${heading}</h1>
    <form id="articleForm" class="form-box">
      <label>Article Title</label>
      <input type="text" name="title" value="${title}" required>
      <label>Article Content</label>
      <textarea name="content" rows="10" required>${content}</textarea>
      <p id="errorMessage" class="error"></p>
      <button class="button" type="submit">Save Article</button>
    </form>
  `;

  const script = `
    <script>
      document.getElementById("articleForm").addEventListener("submit", async function (event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const articleData = Object.fromEntries(formData.entries());
        const response = await fetch("${apiUrl}", {
          method: "${method}",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(articleData)
        });
        const result = await response.json();
        if (response.ok) {
          window.location.href = "/my-articles";
        } else {
          document.getElementById("errorMessage").textContent = result.message;
        }
      });
    </script>
  `;

  return layout(heading, page, user, script);
}

module.exports = articleForm;
