const express = require("express");
const router = express.Router();
const {
  traditionalEvent,
  getAllTraditional,
  updateTraditional,
  deleteTraditional,
} = require("../controllers/traditional_wedding_controller");
const upload = require("../../middleware/uploadFile");
router.post(
  "/upload",
  upload.fields([
    { name: "images", maxCount: 100 },
    { name: "videos", maxCount: 20 },
  ]),
  traditionalEvent,
);
router.get("/get", getAllTraditional);
router.put(
  "/update/:id",
  upload.fields([
    { name: "images", maxCount: 100 },
    { name: "videos", maxCount: 20 },
  ]),
  updateTraditional,
);
router.delete("/delete/:id", deleteTraditional);

module.exports = router;
