const express=require("express");
const router=express.Router();
const {addEvent, getEvents, updateEvent, deleteEvent}=require("../controllers/event_type_controller");
router.post("/add",addEvent);
router.get("/get",getEvents);
router.put("/update/:id",updateEvent);
router.delete("/delete/:id",deleteEvent);
module.exports=router;