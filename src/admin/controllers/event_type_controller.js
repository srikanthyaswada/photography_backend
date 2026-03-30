const eventType = require("../models/event_type_model");

const addEvent = async (req, res) => {
  try {
    const { event_name, event_code ,admin_id} = req.body;
    if (!event_name || !event_code || !admin_id) {
      return res.status(400).json({
        error: "Missing required fields",
        message: "Please provide event_name,event_code and admin_id",
      });
    }
    const eventData = new eventType({
      event_name,
      event_code,
      admin_id,
    });
    await eventData.save();
    res.status(200).json({
      message: "Event Created successfully",
      data: eventData,
    });
  } catch (err) {
    console.log("Event Creation error");
    res.status(500).json({ error: err.message });
  }
};

const getEvents=async(req,res)=>{
  try{
    const data=await eventType.find();
    res.status(200).json({
      message:"Events fetched successfully",
      data,
    });
  }catch(err){
    res.status(500).json({error:err.message})
  }
};

const updateEvent=async(req,res)=>{
  try{
    const {id} = req.params;
    const {event_name,event_code,admin_id}=req.body;

    const updateEventType=await eventType.findByIdAndUpdate(
      id,
      {event_name,event_code,admin_id},
      { new: true },
    )
     if (!updateEventType) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: updateEventType,
    });
  }catch(err){
     console.error("Update Event Error:", err);
    res.status(500).json({
      success: false,
      message: "Unable to update Event. Please try again later.",
    });
  }
};
const deleteEvent = async (req, res) => {
  try {
    const deleteEvent = await eventType.findByIdAndUpdate(
      req.params.id,
       { status: "inactive" },
  { new: true }
     
    );

    if (!deleteEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({
      message: "Event soft deleted successfully",
      data: deleteEvent,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error while soft deleting event",
      error: err.message,
    });
  }
};

module.exports={addEvent,getEvents,updateEvent,deleteEvent}
