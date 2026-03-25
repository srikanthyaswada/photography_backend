const express = require("express");
const router = express.Router();

const {
  createQuotation,
  getAllQuotations,
  updateQuotation,
  deleteQuotation,
  getQuotationById,
} = require("../controllers/quote_controller");

router.post("/create", createQuotation);
router.get("/get", getAllQuotations);
router.get("/getById/:id", getQuotationById);
router.put("/update/:id", updateQuotation);
router.delete("/delete/:id", deleteQuotation);

module.exports = router;
