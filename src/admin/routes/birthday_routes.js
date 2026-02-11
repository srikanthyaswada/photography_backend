const express = require("express");
const router = express.Router();
const { birthdayEvent, getAllBirthday, updateBirthday, deleteBirthday } = require("../controllers/birthday_controller");
const upload = require("../../middleware/uploadFile");
router.post(
  "/upload",
  upload.fields([
    { name: "images", maxCount: 100 },
    { name: "videos", maxCount: 20 },
  ]),
  birthdayEvent,
);
router.get("/get", getAllBirthday);
router.put(
  "/update/:id",
  upload.fields([
    { name: "images", maxCount: 100 },
    { name: "videos", maxCount: 20 },
  ]),
  updateBirthday,
);
router.delete("/delete/:id", deleteBirthday);

module.exports = router;
