const newborn = require("../models/new_born_model");

const createNewbornEvent = async (req, res) => {
  try {
    const { eventType_id, admin_id } = req.body;

    const images =
      req.files?.images?.map((file) =>
        file.path.replace(/\\/g, "/")
      ) || [];

    const videos =
      req.files?.videos?.map((file) =>
        file.path.replace(/\\/g, "/")
      ) || [];

    const newEvent = await newborn.create({
      eventType_id,
      images,
      videos,
      admin_id,
    });

    res.status(201).json({
      success: true,
      message: "Newborn event uploaded successfully",
      data: newEvent,
    });
  } catch (err) {
    console.error("Error uploading newborn event:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const getAllNewbornEvents = async (req, res) => {
  try {
    const events = await newborn
      .find()
      .populate("eventType_id")
      .populate("admin_id");

    res.status(200).json({
      success: true,
      message: "Newborn events fetched successfully",
      data: events,
    });
  } catch (err) {
    console.error("Error fetching newborn events:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const updateNewbornEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { eventType_id, admin_id } = req.body;

    const event = await newborn.findById(id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const newImages =
      req.files?.images?.map((file) =>
        file.path.replace(/\\/g, "/")
      ) || [];

    const newVideos =
      req.files?.videos?.map((file) =>
        file.path.replace(/\\/g, "/")
      ) || [];

    
    event.images = newImages.length > 0 ? newImages : event.images;
    event.videos = newVideos.length > 0 ? newVideos : event.videos;

   
    event.eventType_id = eventType_id || event.eventType_id;
    event.admin_id = admin_id || event.admin_id;

    await event.save();

    res.status(200).json({
      success: true,
      message: "Newborn event updated successfully",
      data: event,
    });
  } catch (err) {
    console.error("Error updating newborn event:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteNewbornEvent = async (req, res) => {
  try {
    const deletedEvent = await newborn.findByIdAndUpdate(
      req.params.id,
      { status: "inactive" },
      { new: true }
    );

    if (!deletedEvent) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Newborn event soft deleted successfully",
      data: deletedEvent,
    });
  } catch (err) {
    console.error("Error deleting newborn event:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  createNewbornEvent,
  getAllNewbornEvents,
  updateNewbornEvent,
  deleteNewbornEvent,
};
