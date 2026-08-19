const express = require("express");
const router = express.Router();
const multer = require("multer");
const excelController = require("../controllers/excelController");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

router.post("/preview", upload.single("file"), excelController.previewExcel);
router.post("/import", excelController.importExcel);
router.get("/export", excelController.exportExcel);

module.exports = router;
