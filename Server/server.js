const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const contactRoutes = require("./routes/contact");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/contacts", contactRoutes);

app.get("/", (req, res) => {
  res.send("Server is running");
});

const PORT = 8000;

connectDB();
app.listen(PORT, () => {
  console.log("Server running on port 8000");
});
