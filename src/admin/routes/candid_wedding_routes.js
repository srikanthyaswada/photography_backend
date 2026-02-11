const express = require("express");
const router = express.Router();

const {
  createCandidEvent,
  getAllCandidEvents,
  updateCandidEvent,
  deleteCandidEvent,
} = require("../controllers/candid_wedding_controller");

const upload = require("../../middleware/uploadFile");

router.post(
  "/upload",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  createCandidEvent,
);

router.get("/get", getAllCandidEvents);

router.put(
  "/update/:id",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  updateCandidEvent,
);

router.delete("/delete/:id", deleteCandidEvent);

module.exports = router;
