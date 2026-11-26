const layout = require("./layout");
const articleItem = require("./articleItem");

function myArticles(articles, user) {
  let articleHTML = "";

  if (articles.length === 0) {
    articleHTML = "<p>You have not written any articles yet.</p>";
  } else {
    articles.forEach(function (article) {
      articleHTML += articleItem(article);
    });
  }

  const page = `
    <h1>My Articles</h1>
    <p>Here you can see the articles written by you.</p>
    <a class="button" href="/article/new">Add New Article</a>
    <section class="article-list">${articleHTML}</section>
  `;

  return layout("My Articles", page, user);
}

module.exports = myArticles;
