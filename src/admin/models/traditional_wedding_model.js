const mongoose = require("mongoose");

const traditionalSchema = new mongoose.Schema(
  {
    eventType_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "eventType",
      required: true,
    },
    images: [{ type: String }],
    videos: [{ type: String }],
    admin_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "admin",
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("traditional", traditionalSchema);
