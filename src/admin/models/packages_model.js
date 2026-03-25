const mongoose = require("mongoose");

const PackageSchema = new mongoose.Schema(
  {
     eventType_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "eventType",
          required: true,
        },

    title: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    features: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("package", PackageSchema);