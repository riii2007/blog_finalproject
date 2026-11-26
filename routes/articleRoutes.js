const router = require("express").Router();
const auth = require("../middleware/auth");
const controller = require("../controllers/articleController");

router.get("/my", auth, controller.getMyArticles);
router.get("/", controller.getAllArticles);
router.get("/:id", controller.getArticle);
router.post("/", auth, controller.createArticle);
router.put("/:id", auth, controller.updateArticle);
router.delete("/:id", auth, controller.deleteArticle);

module.exports = router;
