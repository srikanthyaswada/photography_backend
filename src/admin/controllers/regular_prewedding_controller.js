const regular = require("../models/regular_prewedding_model");

const createRegularEvent = async (req, res) => {
  try {
    const { eventType_id, admin_id } = req.body;

    const images =
      req.files?.images?.map((file) => file.path.replace(/\\/g, "/")) || [];

    const videos =
      req.files?.videos?.map((file) => file.path.replace(/\\/g, "/")) || [];

    const newEvent = await regular.create({
      eventType_id,
      images,
      videos,
      admin_id,
    });

    res.status(201).json({
      success: true,
      message: "Regular event uploaded successfully",
      data: newEvent,
    });
  } catch (err) {
    console.error("Error uploading regular event:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const getAllRegularEvents = async (req, res) => {
  try {
    const events = await regular
      .find()
      .populate("eventType_id")
      .populate("admin_id");

    res.status(200).json({
      success: true,
      message: "Regular events fetched successfully",
      data: events,
    });
  } catch (err) {
    console.error("Error fetching regular events:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const updateRegularEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, index } = req.body;

    const event = await regular.findById(id);
    if (!event) return res.status(404).json({ message: "Event not found" });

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

    res.status(200).json({
      message: "Updated successfully",
      data: event,
    });

  } catch (err) {
    console.error("Error updating regular event:", err);
    res.status(500).json({ error: err.message });
  }
};

const deleteRegularEvent = async (req, res) => {
  try {
    const { type, index } = req.body;

    const event = await regular.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (type === "image") {
      event.images.splice(index, 1);
    }

    if (type === "video") {
      event.videos.splice(index, 1);
    }

    await event.save({ validateBeforeSave: false });

    res.status(200).json({
      message: "Deleted successfully",
      data: event,
    });

  } catch (err) {
    console.error("Error deleting regular event:", err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createRegularEvent,
  getAllRegularEvents,
  updateRegularEvent,
  deleteRegularEvent,
};
