require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectdb = require("./config/db");
const path = require("path");
const adminRoutes = require("./admin/routes/admin_routes");
const eventTypeRoutes = require("./admin/routes/event_type_routes");
const traditionalWeddingRoutes = require("./admin/routes/traditional_wedding_routes");
const regularPreweddingRoutes = require("./admin/routes/regular_prewedding_routes");
const birthdayRoutes = require("./admin/routes/birthday_routes");
const businessMeetupRoutes = require("./admin/routes/business_meetup_routes");
const candidWeddingRoutes = require("./admin/routes/candid_wedding_routes");
const cinematicWeddingRoutes = require("./admin/routes/cinematic_wedding-routes");
const newbornShootRoutes = require("./admin/routes/newborn_shoot_routes");
const productLaunchesRoutes = require("./admin/routes/product_launches_routes");
const galleryRoutes = require("./admin/routes/gallery_routes");
const packagesRoutes=require("./admin/routes/packages_routes");
const quotationRoutes=require("./admin/routes/quote_routes");
const contactRoutes=require("./admin/routes/contact_routes")

connectdb();
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:4200"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  }),
);
app.use("/website_images", express.static(path.resolve("./website_images")));
app.use("/admin", adminRoutes);
app.use("/eventType", eventTypeRoutes);
app.use("/traditionalWedding", traditionalWeddingRoutes);
app.use("/regularPrewedding", regularPreweddingRoutes);
app.use("/birthday", birthdayRoutes);
app.use("/businessMeetup", businessMeetupRoutes);
app.use("/candidWedding", candidWeddingRoutes);
app.use("/cinematicWedding", cinematicWeddingRoutes);
app.use("/newbornShoot", newbornShootRoutes);
app.use("/productLaunches", productLaunchesRoutes);
app.use("/gallery", galleryRoutes);
app.use("/packages",packagesRoutes);
app.use("/quotations",quotationRoutes);
app.use("/contact",contactRoutes)
const port = process.env.PORT || 3007;
app.listen(port, () => {
  console.log("server started at", port);
});
