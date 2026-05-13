const Booking = require("../models/Booking");
const Event = require("../models/Event");
const Enquiry = require("../models/Enquiry");

exports.getDashboard = async (req, res) => {
  try {
    const user = req.session.user;

    if (user.role === "admin") {
      const totalBookings = await Booking.countDocuments({ status: "confirmed" });
      const totalEvents = await Event.countDocuments();
      const openEnquiries = await Enquiry.countDocuments({ status: "new" });

      const capacityStats = await Event.aggregate([
        {
          $project: {
            title: 1,
            capacity: 1,
            availableTickets: 1,
            booked: { $subtract: ["$capacity", "$availableTickets"] }
          }
        },
        {
          $sort: { booked: -1 }
        },
        {
          $limit: 5
        }
      ]);

      const popularEvents = await Booking.aggregate([
        {
          $match: { status: "confirmed" }
        },
        {
          $group: {
            _id: "$event",
            totalTicketsBooked: { $sum: "$numberOfTickets" },
            bookingCount: { $sum: 1 }
          }
        },
        {
          $sort: { totalTicketsBooked: -1 }
        },
        {
          $limit: 5
        },
        {
          $lookup: {
            from: "events",
            localField: "_id",
            foreignField: "_id",
            as: "eventDetails"
          }
        },
        {
          $unwind: "$eventDetails"
        }
      ]);

      return res.render("dashboard", {
        title: "Dashboard",
        userBookings: [],
        totalBookings,
        totalEvents,
        openEnquiries,
        popularEvents,
        capacityStats
      });
    }

    const userBookings = await Booking.find({ user: user._id })
      .populate("event")
      .sort({ createdAt: -1 });

    res.render("dashboard", {
      title: "Dashboard",
      userBookings,
      totalBookings: null,
      totalEvents: null,
      openEnquiries: null,
      popularEvents: [],
      capacityStats: []
    });
  } catch (error) {
    console.error(error);
    req.flash("error", "Dashboard could not be loaded.");
    res.redirect("/");
  }
};
