const layout = require("./layout");
const { escapeHtml } = require("./navbar");

function articleDetail(article, user) {
  const authorName = article.author.username;
  const isOwner = user && (article.author._id.toString() === user.id || user.role === "admin");

  let commentsHTML = "";
  article.comments.forEach(function (comment) {
    commentsHTML += `
      <div class="comment">
        <b>${escapeHtml(comment.author.username)}</b>
        <p>${escapeHtml(comment.content)}</p>
      </div>
    `;
  });

  let commentForm = "";
  if (user) {
    commentForm = `
      <form id="commentForm" class="form-box">
        <label>Write a comment</label>
        <textarea name="content" required></textarea>
        <button class="button" type="submit">Add Comment</button>
      </form>
    `;
  } else {
    commentForm = '<p><a href="/login">Login</a> to add a comment.</p>';
  }

  let editButtons = "";
  if (isOwner) {
    editButtons = `
      <p><a class="button" href="/article/${article._id}/edit">Edit Article</a>
      <button class="button delete-button" id="deleteButton">Delete Article</button></p>
    `;
  }

  const page = `
    <article class="article-detail">
      <p class="muted">Written by ${escapeHtml(authorName)}</p>
      <h1>${escapeHtml(article.title)}</h1>
      <p class="article-content">${escapeHtml(article.content)}</p>
      ${editButtons}
      <hr>
      <h2>Comments</h2>
      ${commentForm}
      ${commentsHTML || "<p>No comments yet.</p>"}
    </article>
  `;

  let script = "";
  if (user) {
    script = `
      <script>
        const commentForm = document.getElementById("commentForm");
        if (commentForm) {
          commentForm.addEventListener("submit", async function (event) {
            event.preventDefault();
            const formData = new FormData(commentForm);
            const response = await fetch("/api/comments/${article._id}", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ content: formData.get("content") })
            });
            if (response.ok) window.location.reload();
            else alert("Could not add comment");
          });
        }
      </script>
    `;
    if (isOwner) {
      script = script.replace("</script>", `
        const deleteButton = document.getElementById("deleteButton");
        deleteButton.addEventListener("click", async function () {
          if (confirm("Are you sure you want to delete this article?")) {
            const response = await fetch("/api/articles/${article._id}", { method: "DELETE" });
            if (response.ok) window.location.href = "/";
            else alert("Could not delete article");
          }
        });
      </script>`);
    }
  }

  return layout(article.title, page, user, script);
}

module.exports = articleDetail;
