const Event = require("../models/Event");

exports.getHome = async (req, res) => {
  try {
    const { search, category, date } = req.query;

    const filter = { isActive: true };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { venue: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    if (category && category !== "All Categories") {
      filter.category = category;
    }

    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      filter.eventDate = { $gte: start, $lt: end };
    }

    const events = await Event.find(filter).sort({ eventDate: 1 });

    res.render("home", {
      title: "Home",
      events,
      filters: {
        search: search || "",
        category: category || "All Categories",
        date: date || ""
      }
    });
  } catch (error) {
    console.error(error);
    req.flash("error", "Events could not be loaded.");
    res.render("home", {
      title: "Home",
      events: [],
      filters: {
        search: "",
        category: "All Categories",
        date: ""
      }
    });
  }
};

exports.getAdminEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ eventDate: 1 });

    res.render("admin-events", {
      title: "Admin Events",
      events,
      editingEvent: null
    });
  } catch (error) {
    console.error(error);
    req.flash("error", "Admin events could not be loaded.");
    res.redirect("/dashboard");
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { title, description, category, venue, eventDate, price, capacity } = req.body;

    await Event.create({
      title,
      description,
      category,
      venue,
      eventDate,
      price: Number(price),
      capacity: Number(capacity),
      availableTickets: Number(capacity)
    });

    req.flash("success", "Event created successfully.");
    res.redirect("/admin/events");
  } catch (error) {
    console.error(error);
    req.flash("error", "Event could not be created. Check all fields.");
    res.redirect("/admin/events");
  }
};

exports.getEditEvent = async (req, res) => {
  try {
    const events = await Event.find().sort({ eventDate: 1 });
    const editingEvent = await Event.findById(req.params.id);

    if (!editingEvent) {
      req.flash("error", "Event not found.");
      return res.redirect("/admin/events");
    }

    res.render("admin-events", {
      title: "Edit Event",
      events,
      editingEvent
    });
  } catch (error) {
    console.error(error);
    req.flash("error", "Event edit page could not be loaded.");
    res.redirect("/admin/events");
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const { title, description, category, venue, eventDate, price, capacity, availableTickets, isActive } = req.body;

    const numericCapacity = Number(capacity);
    let numericAvailableTickets = Number(availableTickets);

    if (numericAvailableTickets > numericCapacity) {
      numericAvailableTickets = numericCapacity;
    }

    await Event.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        category,
        venue,
        eventDate,
        price: Number(price),
        capacity: numericCapacity,
        availableTickets: numericAvailableTickets,
        isActive: isActive === "on"
      },
      { runValidators: true }
    );

    req.flash("success", "Event updated successfully.");
    res.redirect("/admin/events");
  } catch (error) {
    console.error(error);
    req.flash("error", "Event could not be updated.");
    res.redirect("/admin/events");
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);

    req.flash("success", "Event deleted successfully.");
    res.redirect("/admin/events");
  } catch (error) {
    console.error(error);
    req.flash("error", "Event could not be deleted.");
    res.redirect("/admin/events");
  }
};
