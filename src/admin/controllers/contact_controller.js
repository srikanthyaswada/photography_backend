
const Contact = require("../models/contact_model");

const createContact = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    res.status(201).json({
      message: "Contact created",
      data: contact
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: contacts.length,
      data: contacts
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

 const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateContact = async (req, res) => {
  try {
    const updated = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({
      message: "Contact updated",
      data: updated
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


 const deleteContact = async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({
      message: "Contact deleted"
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports={createContact,getAllContacts,getContactById,updateContact,deleteContact}