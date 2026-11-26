const Article = require("../models/Article");
const User = require("../models/User");
const Comment = require("../models/Comment");

exports.getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find()
      .populate("author", "username")
      .populate({ path: "comments", populate: { path: "author", select: "username" } })
      .sort({ createdAt: -1 });
    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyArticles = async (req, res) => {
  try {
    const articles = await Article.find({ author: req.user.id })
      .populate("author", "username")
      .sort({ createdAt: -1 });
    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id)
      .populate("author", "username")
      .populate({ path: "comments", populate: { path: "author", select: "username" } });
    if (!article) return res.status(404).json({ message: "Article not found" });
    res.json(article);
  } catch (error) {
    res.status(400).json({ message: "Invalid article ID" });
  }
};

exports.createArticle = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({ message: "Title and content are required" });
    }
    const article = await Article.create({
      title: title.trim(), content, author: req.user.id
    });
    await User.findByIdAndUpdate(req.user.id, { $addToSet: { articles: article._id } });
    res.status(201).json({ message: "Article created", article });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: "Article not found" });

    const owner = article.author.toString() === req.user.id;
    if (!owner && req.user.role !== "admin") {
      return res.status(403).json({ message: "You cannot edit this article" });
    }

    if (req.body.title !== undefined) article.title = req.body.title.trim();
    if (req.body.content !== undefined) article.content = req.body.content;
    await article.save();
    res.json({ message: "Article updated", article });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: "Article not found" });

    const owner = article.author.toString() === req.user.id;
    if (!owner && req.user.role !== "admin") {
      return res.status(403).json({ message: "You cannot delete this article" });
    }

    await Comment.deleteMany({ article: article._id });
    await User.findByIdAndUpdate(article.author, { $pull: { articles: article._id } });
    await article.deleteOne();
    res.json({ message: "Article deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
