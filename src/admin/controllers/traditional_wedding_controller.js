const traditional = require("../models/traditional_wedding_model");

const traditionalEvent = async (req, res) => {
  try {
    const { eventType_id, admin_id} = req.body;

    const images =
      req.files?.images?.map((file) => file.path.replace(/\\/g, "/")) || [];

    const videos =
      req.files?.videos?.map((file) => file.path.replace(/\\/g, "/")) || [];

   

    const newEvent = new traditional({
      eventType_id,
      images,
      videos,
      admin_id,
     
    });

    await newEvent.save();

    res.status(200).json({
      message: "Event uploaded successfully",
      data: newEvent,
    });
  } catch (err) {
    console.log("Error uploading event:", err);
    res.status(500).json({ error: err.message });
  }
};

const getAllTraditional = async (req, res) => {
  try {
    const events = await traditional
      .find()
      .populate("eventType_id")
      .populate("admin_id");

    res.status(200).json({
      message: "Events fetched successfully",
      data: events,
    });
  } catch (err) {
    console.log("Error fetching events:", err);
    res.status(500).json({ error: err.message });
  }
};

const updateTraditional = async (req, res) => {
  try {
    const { id } = req.params;
    const { eventType_id, admin_id } = req.body;

    const event = await traditional.findById(id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

   
    const newImages = req.files?.images?.map((file) =>
      file.path.replace(/\\/g, "/")
    ) || [];

    const newVideos = req.files?.videos?.map((file) =>
      file.path.replace(/\\/g, "/")
    ) || [];

    
    event.images = newImages.length > 0 ? newImages : event.images;
    event.videos = newVideos.length > 0 ? newVideos : event.videos;

    
    event.eventType_id = eventType_id || event.eventType_id;
    event.admin_id = admin_id || event.admin_id;

    await event.save();

    res.status(200).json({
      message: "Event updated successfully",
      data: event,
    });
  } catch (err) {
    console.log("Error updating event:", err);
    res.status(500).json({ error: err.message });
  }
};

const deleteTraditional = async (req, res) => {
  try {
    const deletedEvent = await traditional.findByIdAndUpdate(
      req.params.id,
      { status: "inactive" },
      { new: true },
    );

    if (!deletedEvent) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json({
      message: "Event soft deleted successfully",
      data: deletedEvent,
    });
  } catch (err) {
    console.log("Error deleting event:", err);
    res.status(500).json({
      message: "Error while soft deleting event",
      error: err.message,
    });
  }
};

module.exports = {
  traditionalEvent,
  getAllTraditional,
  updateTraditional,
  deleteTraditional,
};
