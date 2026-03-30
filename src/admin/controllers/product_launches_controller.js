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
      message: "Product uploaded successfully",
      data: newEvent,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAllProductEvents = async (req, res) => {
  try {
    const events = await product
      .find()
      .populate("eventType_id")
      .populate("admin_id");

    res.json({ success: true, data: events });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateProductEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, index } = req.body;

    const event = await product.findById(id);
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

    return res.json({
      success: true,
      message: `${type} updated`,
      data: event,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteProductEvent = async (req, res) => {
  try {
   
    const { type, index } = req.body;

    const event = await product.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Not found" });

    if (type === "image") event.images.splice(index, 1);
    if (type === "video") event.videos.splice(index, 1);

    await event.save({ validateBeforeSave: false });
    return res.json({
      success: true,
      message: `${type} deleted`,
      data: event,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createProductEvent,
  getAllProductEvents,
  updateProductEvent,
  deleteProductEvent,
};
