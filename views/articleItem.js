const { escapeHtml } = require("./navbar");

function articleItem(article) {
  const authorName = article.author ? article.author.username : "Unknown";
  const shortContent = article.content.substring(0, 150);

  return `
    <div class="article-card">
      <p class="muted">By ${escapeHtml(authorName)}</p>
      <h2><a href="/article/${article._id}">${escapeHtml(article.title)}</a></h2>
      <p>${escapeHtml(shortContent)}...</p>
      <a href="/article/${article._id}">Read more</a>
    </div>
  `;
}

module.exports = articleItem;
