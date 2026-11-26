const Comment = require("../models/Comment");
const Article = require("../models/Article");

exports.addComment = async (req, res) => {
  try {
    const content = req.body.content?.trim();
    if (!content) return res.status(400).json({ message: "Comment is required" });

    const article = await Article.findById(req.params.articleId);
    if (!article) return res.status(404).json({ message: "Article not found" });

    const comment = await Comment.create({
      content, author: req.user.id, article: article._id
    });
    article.comments.push(comment._id);
    await article.save();
    await comment.populate("author", "username");

    res.status(201).json({ message: "Comment added", comment });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    const owner = comment.author.toString() === req.user.id;
    if (!owner && req.user.role !== "admin") {
      return res.status(403).json({ message: "You cannot delete this comment" });
    }

    await Article.findByIdAndUpdate(comment.article, { $pull: { comments: comment._id } });
    await comment.deleteOne();
    res.json({ message: "Comment deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
