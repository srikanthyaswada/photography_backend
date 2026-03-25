const quotation = require("../models/quote_model");
const createQuotation = async (req, res) => {
  try {
    const {
      mainType,
      subType,
      name,
      mobile,
      email,
      title,
      price,
      items
    } = req.body;

    
    if (!name || !mobile || !email) {
      return res.status(400).json({
        success: false,
        message: "Name, mobile, and email are required"
      });
    }

    const newPackage = new Package({
      mainType,
      subType,
      name,
      mobile,
      email,
      title,
      price,
      items
    });

    const saved = await newPackage.save();

    res.status(201).json({
      success: true,
      message: "Package created successfully",
      data: saved
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating package",
      error: error.message
    });
  }
};



 const getAllQuotations = async (req, res) => {
  try {
    const data = await quote.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: data.length,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching data"
    });
  }
};



const getQuotationById = async (req, res) => {
  try {
    const data = await quote.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({
      success: true,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching package"
    });
  }
};



const updateQuotation = async (req, res) => {
  try {
    const updated = await quote.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "Updated successfully",
      data: updated
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Update failed"
    });
  }
};
const deleteQuotation = async (req, res) => {
  try {
    await quote.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Delete failed"
    });
  }
};

module.exports={createQuotation,getQuotationById,getAllQuotations,updateQuotation,deleteQuotation}