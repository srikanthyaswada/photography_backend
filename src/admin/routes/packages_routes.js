const express = require("express");
const router = express.Router();

const {
  createPackage,
  getPackages,
  getPackageById,
  updatePackage,
  deletePackage,
} = require("../controllers/packages_controller");

router.post("/add", createPackage);
router.get("/get", getPackages);
router.get("/get/:id", getPackageById);
router.put("/update/:id", updatePackage);
router.delete("/delete/:id", deletePackage);
module.exports = router;
