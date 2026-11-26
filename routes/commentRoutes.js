const router = require("express").Router();
const auth = require("../middleware/auth");
const controller = require("../controllers/commentController");

router.post("/:articleId", auth, controller.addComment);
router.delete("/:id", auth, controller.deleteComment);

module.exports = router;
