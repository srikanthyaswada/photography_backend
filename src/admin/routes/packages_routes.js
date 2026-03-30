const express = require("express");
const router = express.Router();

const {
  createPackage,
  getPackages,
  updatePackage,
  deletePackage,
  
  getPackagesByEventName,
} = require("../controllers/packages_controller");

router.post("/add", createPackage);
router.get("/get", getPackages);
router.get("/event/:event_name", getPackagesByEventName);
router.put("/update/:id", updatePackage);
router.delete("/delete/:id", deletePackage);
module.exports = router;
