const gallery = require("../models/gallery_model");

const createGalleryEvent = async (req, res) => {
  try {
    const { eventType, admin_id } = req.body;

    const images = req.files?.images?.map((file) => file.path) || [];
    const videos = req.files?.videos?.map((file) => file.path) || [];

    const newEvent = await gallery.create({
      eventType,
      images,
      videos,
      admin_id,
    });

    res.status(201).json({
      success: true,
      message: "Gallery event uploaded successfully",
      data: newEvent,
    });
  } catch (err) {
    console.log("Error uploading event:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const getAllGalleryEvents = async (req, res) => {
  try {
    const events = await gallery.find({ status: "active" })
      .populate("eventType")
      .populate("admin_id")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Gallery events fetched successfully",
      data: events,
    });
  } catch (err) {
    console.log("Error fetching events:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const updateGalleryEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { eventType, admin_id } = req.body;
    const images = req.files["images"]?.map((file) => file.path) || [];
    const videos = req.files["videos"]?.map((file) => file.path) || [];
    const updatedEvent = await gallery.findByIdAndUpdate(
      id,
      { eventType, images, videos, admin_id },
      { new: true },
    );
    if (!updatedEvent) {
      return res.status(404).json({
        message: "Event not found",
      });
    }
    res.status(200).json({
      message: "Event updated successfully",
      data: updatedEvent,
    });
  } catch (err) {
    console.log("Error updating event:", err);
    res.status(500).json({ error: err.message });
  }
};

const deleteGalleryEvent = async (req, res) => {
  try {
    const deletedEvent = await gallery.findByIdAndUpdate(
      req.params.id,
      { status: "inactive" },
      { new: true },
    );

    if (!deletedEvent) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Gallery event soft deleted successfully",
      data: deletedEvent,
    });
  } catch (err) {
    console.log("Error deleting event:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

module.exports = {
  createGalleryEvent,
  getAllGalleryEvents,
  updateGalleryEvent,
  deleteGalleryEvent,
};
