const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
    },

    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true
    },

    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true
    },

    status: {
      type: String,
      enum: ["new", "read", "resolved"],
      default: "new"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
