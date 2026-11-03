const express = require("express");
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const name = file.originalname.toLowerCase();
    if (name.endsWith(".pdf") || name.endsWith(".docx")) {
      return cb(null, true);
    }
    cb(new Error("Only PDF and DOCX files are supported."));
  },
});

const {
  analyzeRfp,
  extractRfpUpload,
} = require("../controllers/aiController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/upload-rfp",
  protect,
  authorize("contractor", "writer", "admin"),
  upload.single("rfpFile"),
  extractRfpUpload
);

router.post(
  "/analyze-rfp",
  protect,
  authorize("contractor", "writer", "admin"),
  analyzeRfp
);

module.exports = router;
