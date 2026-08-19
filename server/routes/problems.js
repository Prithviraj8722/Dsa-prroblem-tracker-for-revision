const express = require("express");
const router = express.Router();
const problemController = require("../controllers/problemController");

router.get("/dashboard", problemController.getDashboard);
router.post("/seed-sample", problemController.seedSampleData);
router.get("/export", problemController.exportExcel);

router.get("/", problemController.getProblems);
router.post("/", problemController.createProblem);
router.get("/:id", problemController.getProblemById);
router.post("/:id/revise", problemController.markRevision);
router.delete("/:id", problemController.deleteProblem);

module.exports = router;
