const Package = require("../models/packages_model");
const eventType = require("../models/event_type_model");


const createPackage = async (req, res) => {
  try {
    const { eventType_id, title, price, features } = req.body;

    const newPackage = await Package.create({
      eventType_id,
      title,
      price,
      features,
    });

    res.status(201).json({
      success: true,
      message: "Package created successfully",
      data: newPackage,
    });
  } catch (err) {
    console.log("Error creating package:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};



const getPackages = async (req, res) => {
  try {
    const { eventType_id } = req.query;

    let filter = { status: "active" };

    if (eventType_id) {
      filter.eventType_id = eventType_id;
    }

    const packages = await Package.find(filter).populate("eventType_id");

    res.status(200).json({
      success: true,
      message: "Packages fetched successfully",
      data: packages,
    });
  } catch (err) {
    console.log("Error fetching packages:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};



const getPackagesByEventName = async (req, res) => {
  try {
    const { event_name } = req.params;

    const event = await eventType.findOne({
      event_name: { $regex: new RegExp(`^${event_name}$`, "i") }
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const packages = await Package.find({
      eventType_id: event._id,
    }).populate("eventType_id");

    if (!packages.length) {
      return res.status(404).json({
        success: false,
        message: "No packages found for this event",
      });
    }

    res.status(200).json({
      success: true,
      data: packages,
    });

  } catch (err) {
    console.log("Error fetching packages:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const updatePackage = async (req, res) => {
  try {
    const { title, price, features } = req.body;

    const updated = await Package.findByIdAndUpdate(
      req.params.id,
      { title, price, features },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Package updated successfully",
      data: updated,
    });
  } catch (err) {
    console.log("Error updating package:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};



const deletePackage = async (req, res) => {
  try {
    const deleted = await Package.findByIdAndUpdate(
      req.params.id,
      { status: "inactive" },
      { new: true }
    );

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Package deleted successfully",
      data: deleted,
    });
  } catch (err) {
    console.log("Error deleting package:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};


module.exports = {
  createPackage,
  getPackages,
  getPackagesByEventName,
  updatePackage,
  deletePackage,
};