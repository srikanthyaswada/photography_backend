const admin = require("../models/admin_model");
const bcrypt = require("bcrypt");

const adminRegister = async (req, res) => {
  try {
    const { admin_name, admin_mail, admin_phone, admin_password } = req.body;
    const requiredFields = {
      admin_name,
      admin_mail,
      admin_phone,
      admin_password,
    };
    const missingFields = Object.keys(requiredFields).filter(
      (key) => !requiredFields[key],
    );
    if (missingFields.length > 0) {
      return res.status(400).json({
        error: "Missing required fields",
        missing_fields: missingFields,
      });
    }
    const hashpassword = await bcrypt.hash(admin_password, 8);
    const newAdmin = new admin({
      admin_name,
      admin_mail,
      admin_phone,
      admin_password: hashpassword,
    });
    await newAdmin.save();
    res.status(200).json({
      message: "Admin registered successfully",
      data: newAdmin,
    });
  } catch (err) {
    console.log("Registration error:", err);
    res.status(500).json({
      message: "Failed to Register admin",
      error: err.message,
    });
  }
};

const adminLogin = async (req, res) => {
  try {
    const { admin_mail, admin_password } = req.body;
    const newAdmin = await admin.findOne({ admin_mail });

    if (!newAdmin) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(
      admin_password,
      newAdmin.admin_password,
    );
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }
    return res.status(200).json({
      message: "Login successful",
      data: newAdmin,
    });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ error: "Login failed", details: err.message });
  }
};

module.exports = { adminRegister, adminLogin };
