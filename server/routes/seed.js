const express = require("express");
const router = express.Router();
const seedController = require("../controllers/seedController");

router.post("/neetcode150", seedController.seedNeetCode150);
router.post("/sample", seedController.seedSampleData);
router.post("/clear", seedController.clearAll);

module.exports = router;
