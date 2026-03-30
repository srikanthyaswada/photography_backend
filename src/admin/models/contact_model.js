const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
   eventType: {
       type:String,
       required:true,
      },
  message: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model("Contact", contactSchema);