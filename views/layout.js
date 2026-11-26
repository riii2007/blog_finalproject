const { navbar } = require("./navbar");

function layout(title, pageContent, user = null, extraScript = "") {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title} - My Blog</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      ${navbar(user)}
      <main class="container">${pageContent}</main>
      <footer>My Blog - Student Blog Project</footer>
      ${extraScript}
    </body>
    </html>
  `;
}

module.exports = layout;
