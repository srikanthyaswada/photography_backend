const express = require("express");
const router = express.Router();

const {
  createGalleryEvent,
  getAllGalleryEvents,
  updateGalleryEvent,
  deleteGalleryEvent,
} = require("../controllers/gallery_controller");

const upload = require("../../middleware/uploadFile");

router.post(
  "/",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  createGalleryEvent,
);

router.get("/", getAllGalleryEvents);

router.put(
  "/:id",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  updateGalleryEvent,
);

router.delete("/:id", deleteGalleryEvent);

module.exports = router;
