const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema(
  {
    eventType: {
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

module.exports = mongoose.model("gallery", gallerySchema);
