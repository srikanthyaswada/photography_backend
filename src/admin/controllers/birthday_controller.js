const birthday = require("../models/birthday_model");

const birthdayEvent = async (req, res) => {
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

    const newEvent = await birthday.create({
      eventType_id,
      images,
      videos,
      admin_id,
    });

    res.status(201).json({
      success: true,
      message: "Birthday uploaded successfully",
      data: newEvent,
    });
  } catch (err) {
    console.log("Error uploading Birthday:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const getAllBirthday = async (req, res) => {
  try {
    const events = await birthday
      .find()
      .populate("eventType_id")
      .populate("admin_id")
      

    res.status(200).json({
      success: true,
      message: "Birthday events fetched successfully",
      data: events,
    });
  } catch (err) {
    console.log("Error fetching events:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const updateBirthday = async (req, res) => {
  try {
    const { id } = req.params;
    const { eventType_id, admin_id } = req.body;

    const event = await birthday.findById(id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Birthday not found",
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
      message: "Birthday updated successfully",
      data: event,
    });
  } catch (err) {
    console.log("Error updating Birthday:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteBirthday = async (req, res) => {
  try {
    const deletedEvent = await birthday.findByIdAndUpdate(
      req.params.id,
      { status: "inactive" },
      { new: true }
    );

    if (!deletedEvent) {
      return res.status(404).json({
        success: false,
        message: "Birthday not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Birthday soft deleted successfully",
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
  birthdayEvent,
  getAllBirthday,
  updateBirthday,
  deleteBirthday,
};
