const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true
    },

    description: {
      type: String,
      required: [true, "Event description is required"],
      trim: true
    },

    category: {
      type: String,
      required: [true, "Event category is required"],
      enum: ["Conference", "Workshop", "Music Festival", "Private Event", "Other"]
    },

    venue: {
      type: String,
      required: [true, "Venue is required"],
      trim: true
    },

    eventDate: {
      type: Date,
      required: [true, "Event date is required"]
    },

    price: {
      type: Number,
      required: [true, "Ticket price is required"],
      min: [0, "Price cannot be negative"]
    },

    capacity: {
      type: Number,
      required: [true, "Event capacity is required"],
      min: [1, "Capacity must be at least 1"]
    },

    availableTickets: {
      type: Number,
      min: [0, "Available tickets cannot be negative"]
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

eventSchema.pre("validate", function (next) {
  if (this.isNew && this.availableTickets === undefined) {
    this.availableTickets = this.capacity;
  }

  if (this.availableTickets > this.capacity) {
    this.availableTickets = this.capacity;
  }

  next();
});

module.exports = mongoose.model("Event", eventSchema);
