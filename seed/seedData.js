require("dotenv").config();

const bcrypt = require("bcrypt");
const mongoose = require("mongoose");

const User = require("../models/User");
const Event = require("../models/Event");
const Booking = require("../models/Booking");
const Enquiry = require("../models/Enquiry");

const connect = async () => {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smart_event_platform";
  await mongoose.connect(uri);
};

const seedData = async () => {
  try {
    await connect();

    await Booking.deleteMany();
    await Enquiry.deleteMany();
    await Event.deleteMany();
    await User.deleteMany();

    const adminPassword = await bcrypt.hash("Admin123!", 10);
    const userPassword = await bcrypt.hash("User123!", 10);

    await User.create([
      {
        fullName: "System Admin",
        email: "admin@smartevents.co.za",
        password: adminPassword,
        role: "admin"
      },
      {
        fullName: "Test User",
        email: "user@smartevents.co.za",
        password: userPassword,
        role: "user"
      }
    ]);

    await Event.insertMany([
      {
        title: "Tech Innovation Conference",
        description: "A corporate conference focused on software systems, data, cloud and digital transformation.",
        category: "Conference",
        venue: "Johannesburg Convention Centre",
        eventDate: new Date("2026-06-15"),
        price: 350,
        capacity: 200,
        availableTickets: 200
      },
      {
        title: "Business Workshop",
        description: "A practical event covering teamwork, leadership, project delivery and business operations.",
        category: "Workshop",
        venue: "Cape Town Training Hub",
        eventDate: new Date("2026-07-10"),
        price: 150,
        capacity: 50,
        availableTickets: 50
      },
      {
        title: "Summer Music Festival",
        description: "An outdoor music event with multiple acts, controlled ticketing and capacity management.",
        category: "Music Festival",
        venue: "Pretoria Outdoor Arena",
        eventDate: new Date("2026-08-20"),
        price: 250,
        capacity: 500,
        availableTickets: 500
      },
      {
        title: "Private Networking Evening",
        description: "A private business networking event for invited guests and professionals.",
        category: "Private Event",
        venue: "Sandton Business Lounge",
        eventDate: new Date("2026-09-05"),
        price: 500,
        capacity: 80,
        availableTickets: 80
      }
    ]);

    await Enquiry.create({
      fullName: "Sample Client",
      email: "client@example.com",
      subject: "Corporate booking enquiry",
      message: "Please send more information about booking a private corporate event.",
      status: "new"
    });

    console.log("Database seeded successfully.");
    console.log("Admin login: admin@smartevents.co.za / Admin123!");
    console.log("User login: user@smartevents.co.za / User123!");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

seedData();
