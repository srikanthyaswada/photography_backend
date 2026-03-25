const product = require("../models/product_launches_model");

const createProductEvent = async (req, res) => {
  try {
    const { eventType_id, admin_id } = req.body;

    const images =
      req.files?.images?.map((file) => file.path.replace(/\\/g, "/")) || [];

    const videos =
      req.files?.videos?.map((file) => file.path.replace(/\\/g, "/")) || [];

    const newEvent = await product.create({
      eventType_id,
      images,
      videos,
      admin_id,
    });

    res.status(201).json({
      success: true,
      message: "Product event uploaded successfully",
      data: newEvent,
    });
  } catch (err) {
    console.error("Error uploading product event:", err);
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
      .populate("eventType_id")
      .populate("admin_id");

    res.status(200).json({
      success: true,
      message: "Product events fetched successfully",
      data: events,
    });
  } catch (err) {
    console.error("Error fetching product events:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const updateProductEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { eventType_id, admin_id } = req.body;

    const event = await product.findById(id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const newImages =
      req.files?.images?.map((file) => file.path.replace(/\\/g, "/")) || [];

    const newVideos =
      req.files?.videos?.map((file) => file.path.replace(/\\/g, "/")) || [];

    // Replace only if new files exist
    event.images = newImages.length > 0 ? newImages : event.images;
    event.videos = newVideos.length > 0 ? newVideos : event.videos;

    event.eventType_id = eventType_id || event.eventType_id;
    event.admin_id = admin_id || event.admin_id;

    await event.save();

    res.status(200).json({
      success: true,
      message: "Product event updated successfully",
      data: event,
    });
  } catch (err) {
    console.error("Error updating product event:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteProductEvent = async (req, res) => {
  try {
    const deletedEvent = await product.findByIdAndUpdate(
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
      message: "Product event soft deleted successfully",
      data: deletedEvent,
    });
  } catch (err) {
    console.error("Error deleting product event:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  createProductEvent,
  getAllProductEvents,
  updateProductEvent,
  deleteProductEvent,
};
