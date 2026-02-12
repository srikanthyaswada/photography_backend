const product = require("../models/product_launches_model");

const createProductEvent = async (req, res) => {
  try {
    const { eventType, admin_id, packages } = req.body;

    const images = req.files?.images?.map((file) => file.path) || [];
    const videos = req.files?.videos?.map((file) => file.path) || [];

    const parsedPackages =
      typeof packages === "string" ? JSON.parse(packages) : packages;

    const newEvent = await product.create({
      eventType,
      images,
      videos,
      admin_id,
      packages: parsedPackages || [],
    });

    res.status(201).json({
      success: true,
      message: "Product event uploaded successfully",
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

const getAllProductEvents = async (req, res) => {
  try {
    const events = await product
      .find()
      .populate("eventType")
      .populate("admin_id")
      

    res.status(200).json({
      success: true,
      message: "Product events fetched successfully",
      data: events,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const updateProductEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { eventType, admin_id, packages } = req.body;

    const event = await product.findById(id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const images = req.files?.images
      ? req.files.images.map((file) => file.path)
      : event.images;

    const videos = req.files?.videos
      ? req.files.videos.map((file) => file.path)
      : event.videos;

    const parsedPackages =
      typeof packages === "string" ? JSON.parse(packages) : packages;

    event.eventType = eventType || event.eventType;
    event.admin_id = admin_id || event.admin_id;
    event.images = images;
    event.videos = videos;
    event.packages = parsedPackages || event.packages;

    await event.save();

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: event,
    });
  } catch (err) {
    console.log("Error updating event:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteProductEvent = async (req, res) => {
  try {
    const deletedEvent = await product.findByIdAndUpdate(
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
      message: "Product event soft deleted successfully",
      data: deletedEvent,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

module.exports = {
  createProductEvent,
  getAllProductEvents,
  updateProductEvent,
  deleteProductEvent,
};
