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
  "/upload",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  createNewbornEvent,
);

router.get("/get", getAllNewbornEvents);

router.put(
  "/update:id",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  updateNewbornEvent,
);

router.delete("/delete:id", deleteNewbornEvent);

module.exports = router;
