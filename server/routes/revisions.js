const express = require("express");
const router = express.Router();
const revisionController = require("../controllers/revisionController");

router.post("/:id/complete", revisionController.completeRevision);
router.get("/today", revisionController.getTodayRevisions);
router.get("/overdue", revisionController.getOverdueRevisions);
router.get("/upcoming", revisionController.getUpcomingRevisions);
router.get("/calendar", revisionController.getCalendarRevisions);

module.exports = router;
