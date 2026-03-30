const traditional = require("../models/traditional_wedding_model");

const traditionalEvent = async (req, res) => {
  try {
    const { eventType_id, admin_id } = req.body;

    const images =
      req.files?.images?.map((f) => f.path.replace(/\\/g, "/")) || [];
    const videos =
      req.files?.videos?.map((f) => f.path.replace(/\\/g, "/")) || [];

    const newEvent = new traditional({
      eventType_id,
      images,
      videos,
      admin_id,
    });

    await newEvent.save();

    return res
      .status(200)
      .json({ message: "Updated existing event", data: newEvent });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

const getAllTraditional = async (req, res) => {
  try {
    const events = await traditional.find();
    res.status(200).json({ data: events });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateTraditional = async (req, res) => {
  try {
    const { id } = req.params;
    let { type, index } = req.body;

    const event = await traditional.findById(id);
    if (!event) return res.status(404).json({ message: "Not found" });

    let file;

    if (type === "image" && req.files?.images) {
      file = req.files.images[0];
    }

    if (type === "video" && req.files?.videos) {
      file = req.files.videos[0];
    }

    if (!file) {
      return res.status(400).json({ message: "File missing" });
    }

    const filePath = file.path.replace(/\\/g, "/");
    const i = Number(index);

    if (type === "image") event.images[i] = filePath;
    if (type === "video") event.videos[i] = filePath;

    await event.save({ validateBeforeSave: false });

    res.status(200).json({ message: "Updated", data: event });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};
const deleteTraditional = async (req, res) => {
  try {
    const { type, index } = req.body;

    const event = await traditional.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    if (type === "image") event.images.splice(index, 1);
    if (type === "video") event.videos.splice(index, 1);

    await event.save({ validateBeforeSave: false });

    res.status(200).json({ message: "Deleted", data: event });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  traditionalEvent,
  getAllTraditional,
  updateTraditional,
  deleteTraditional,
};
