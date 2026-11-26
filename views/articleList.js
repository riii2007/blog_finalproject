const layout = require("./layout");
const articleItem = require("./articleItem");

function articleList(articles, user) {
  let articleHTML = "";

  if (articles.length === 0) {
    articleHTML = "<p>No articles have been posted yet.</p>";
  } else {
    articles.forEach(function (article) {
      articleHTML += articleItem(article);
    });
  }

  const page = `
    <section class="welcome-box">
      <h1>Welcome to My Blog</h1>
      <p>Read stories and share your ideas with other people.</p>
      ${user ? '<a class="button" href="/article/new">Write an article</a>' : '<a class="button" href="/register">Join the blog</a>'}
    </section>
    <h2>All Articles</h2>
    <section class="article-list">${articleHTML}</section>
  `;

  return layout("All Articles", page, user);
}

module.exports = articleList;
