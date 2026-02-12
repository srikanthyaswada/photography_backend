const express = require("express");
const router = express.Router();

const {
  createNewbornEvent,
  getAllNewbornEvents,
  updateNewbornEvent,
  deleteNewbornEvent,
} = require("../controllers/newborn_shoot_controller");

const upload = require("../../middleware/uploadFile");

router.post(
  "/",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  createNewbornEvent,
);

router.get("/", getAllNewbornEvents);

router.put(
  "/:id",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  updateNewbornEvent,
);

router.delete("/:id", deleteNewbornEvent);

module.exports = router;
