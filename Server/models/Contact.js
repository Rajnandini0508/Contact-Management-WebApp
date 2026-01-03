const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: Number,
    required: true,
  },
  message: {
    type: String,
  },
},{ timestamps: true });

const Contact = new mongoose.model("Contact", ContactSchema);

module.exports = Contact;
