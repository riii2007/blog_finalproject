require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const Article = require("./models/Article");

const auth = require("./middleware/auth");
const optionalAuth = require("./middleware/optionalAuth");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/articles", require("./routes/articleRoutes"));
app.use("/api/comments", require("./routes/commentRoutes"));

const articleList = require("./views/articleList");
const myArticles = require("./views/myArticles");
const articleForm = require("./views/articleForm");
const articleDetail = require("./views/articleDetail");
const login = require("./views/login");
const register = require("./views/register");

app.get("/style.css", function (req, res) {
  res.sendFile(__dirname + "/assets/style.css");
});

app.get("/", optionalAuth, async function (req, res) {
  try {
    const articles = await Article.find()
      .populate("author", "username")
      .sort({ createdAt: -1 });

    res.send(articleList(articles, req.user));
  } catch (error) {
    res.status(500).send("Could not load articles");
  }
});

app.get("/login", function (req, res) {
  res.send(login());
});

app.get("/register", function (req, res) {
  res.send(register());
});

app.get("/my-articles", auth, async function (req, res) {
  try {
    const articles = await Article.find({ author: req.user.id })
      .populate("author", "username");

    res.send(myArticles(articles, req.user));
  } catch (error) {
    res.status(500).send("Could not load your articles");
  }
});

app.get("/article/new", auth, function (req, res) {
  res.send(articleForm(req.user));
});

app.get("/article/:id/edit", auth, async function (req, res) {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).send("Article not found");

    const isOwner = article.author.toString() === req.user.id;
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).send("You cannot edit this article");
    }

    res.send(articleForm(req.user, article));
  } catch (error) {
    res.status(400).send("Invalid article ID");
  }
});

app.get("/article/:id", optionalAuth, async function (req, res) {
  try {
    const article = await Article.findById(req.params.id)
      .populate("author", "username")
      .populate({
        path: "comments",
        populate: { path: "author", select: "username" }
      });

    if (!article) return res.status(404).send("Article not found");
    res.send(articleDetail(article, req.user));
  } catch (error) {
    res.status(400).send("Invalid article ID");
  }
});

app.use(function (req, res) {
  res.status(404).send("Page not found");
});

const PORT = process.env.PORT || 3000;
connectDB().then(function () {
  app.listen(PORT, function () {
    console.log("Server started at http://localhost:" + PORT);
  });
});
