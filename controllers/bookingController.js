const Booking = require("../models/Booking");
const Event = require("../models/Event");

exports.createBooking = async (req, res) => {
  try {
    const { eventId, numberOfTickets } = req.body;
    const ticketsRequested = Number(numberOfTickets);

    if (!eventId || !ticketsRequested || ticketsRequested < 1) {
      req.flash("error", "Please select a valid event and ticket quantity.");
      return res.redirect("/");
    }

    const event = await Event.findOneAndUpdate(
      {
        _id: eventId,
        isActive: true,
        availableTickets: { $gte: ticketsRequested }
      },
      {
        $inc: { availableTickets: -ticketsRequested }
      },
      {
        new: true
      }
    );

    if (!event) {
      req.flash("error", "Not enough tickets available or event is inactive.");
      return res.redirect("/");
    }

    await Booking.create({
      user: req.session.user._id,
      event: event._id,
      numberOfTickets: ticketsRequested,
      totalPrice: ticketsRequested * event.price
    });

    req.flash("success", "Ticket booking confirmed.");
    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    req.flash("error", "Booking failed.");
    res.redirect("/");
  }
};
