const express = require("express");
const router = express.Router();

const {
  createProductEvent,
  getAllProductEvents,
  updateProductEvent,
  deleteProductEvent,
} = require("../controllers/product_launches_controller");

const upload = require("../../middleware/uploadFile");

router.post(
  "/upload",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  createProductEvent,
);

router.get("/get", getAllProductEvents);

router.put(
  "/update:id",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "videos", maxCount: 20 },
  ]),
  updateProductEvent,
);

router.delete("/delete:id", deleteProductEvent);

module.exports = router;
