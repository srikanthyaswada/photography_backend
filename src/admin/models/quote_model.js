const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  label: { type: String, required: true }
});

const quotationSchema = new mongoose.Schema(
  {
    mainType: { type: String },
    subType: { type: String },

    name: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },

    title: { type: String },
    price: { type: Number },

    items: [itemSchema] 
  },
  { timestamps: true }
);

module.exports = mongoose.model("quotation", quotationSchema);