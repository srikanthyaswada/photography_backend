const express = require("express");
const router = express.Router();

const {
  createBusinessEvent,
  getAllBusinessEvents,
  updateBusinessEvent,
  deleteBusinessEvent,
} = require("../controllers/business_meetup_controller");

const upload = require("../../middleware/uploadFile");

router.post(
  "/upload",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  createBusinessEvent,
);

router.get("/get", getAllBusinessEvents);

router.put(
  "/update/:id",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  updateBusinessEvent,
);

router.delete("/delete/:id", deleteBusinessEvent);

module.exports = router;
