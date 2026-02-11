const mongoose = require("mongoose");
const eventTypeSchema = new mongoose.Schema(
  {
    event_name: {
      type: String,
      required: true,
    },
    event_code: {
      type: String,
      required: true,
    },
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
  {
    timestamps: true,
  },
);
module.exports = mongoose.model("eventType", eventTypeSchema);
