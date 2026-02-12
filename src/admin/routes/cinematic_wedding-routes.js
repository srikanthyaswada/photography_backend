const express = require("express");
const router = express.Router();
const {
  createCinematicEvent,
  getAllCinematicEvents,
  updateCinematicEvent,
  deleteCinematicEvent,
} = require("../controllers/cinematic_wedding_controller");
const upload = require("../../middleware/uploadFile");

router.post(
  "/",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  createCinematicEvent,
);
router.get("/", getAllCinematicEvents);
router.put(
  "/:id",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  updateCinematicEvent,
);
router.delete("/:id", deleteCinematicEvent);

module.exports = router;
