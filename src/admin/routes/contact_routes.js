// routes/contactRoutes.js
const express = require("express");
const router = express.Router();

const {
  createContact,
  getAllContacts,
  getContactById,
  updateContact,
  deleteContact
} = require("../controllers/contact_controller");


router.post("/create", createContact);        
router.get("/get", getAllContacts);        
router.get("/getById/:id", getContactById);     
router.put("/update/:id", updateContact);      
router.delete("/delete/:id", deleteContact);   

module.exports = router;