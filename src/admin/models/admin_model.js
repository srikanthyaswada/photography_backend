const mongoose = require("mongoose");
const adminSchema = new mongoose.Schema({
  admin_name: {
    type: String,
    required: true,
  },
  admin_mail: {
    type: String,
    required: true,
  },
  admin_phone: {
    type: String,
    required: true,
  },
  admin_password: {
    type: String,
    required: true,
  },
},
{
  timestamps:true,
});
module.exports = mongoose.model("admin", adminSchema);
