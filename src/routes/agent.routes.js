const router = require("express").Router();
const controller = require("../controllers/agent.controller");

router.post("/article", controller.generateArticle);
router.post("/reel", controller.generateReel);

export default router;
