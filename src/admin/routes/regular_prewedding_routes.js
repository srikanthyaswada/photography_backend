const express = require("express");
const router = express.Router();

const {
  createRegularEvent,
  getAllRegularEvents,
  updateRegularEvent,
  deleteRegularEvent,
} = require("../controllers/regular_prewedding_controller");

const upload = require("../../middleware/uploadFile");

router.post(
  "/",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  createRegularEvent
);

router.get("/", getAllRegularEvents);

router.put(
  "/:id",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  updateRegularEvent
);

router.delete("/:id", deleteRegularEvent);

module.exports = router;
