const mongoose = require("mongoose");

const cinematicSchema = new mongoose.Schema(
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
  //    packages: [
  //   {
  //     title: {
  //       type: String,
  //       required: true
  //     },
  //     price: {
  //       type: Number,
  //       required: true
  //     },
  //     features: [
  //       {
  //         type: String
  //       }
  //     ]
  //   }
  // ]

  },
  { timestamps: true },
);

module.exports = mongoose.model("cinematic", cinematicSchema);
