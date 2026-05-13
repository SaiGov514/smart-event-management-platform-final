const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"]
    },

    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event is required"]
    },

    numberOfTickets: {
      type: Number,
      required: [true, "Number of tickets is required"],
      min: [1, "At least 1 ticket must be booked"]
    },

    totalPrice: {
      type: Number,
      required: true,
      min: [0, "Total price cannot be negative"]
    },

    status: {
      type: String,
      enum: ["confirmed", "cancelled"],
      default: "confirmed"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Booking", bookingSchema);
