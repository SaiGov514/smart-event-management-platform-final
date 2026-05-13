const Enquiry = require("../models/Enquiry");

exports.getContact = async (req, res) => {
  try {
    let enquiries = [];

    if (req.session.user && req.session.user.role === "admin") {
      enquiries = await Enquiry.find().sort({ createdAt: -1 });
    }

    res.render("contact", {
      title: "Contact",
      enquiries
    });
  } catch (error) {
    console.error(error);
    req.flash("error", "Contact page could not be loaded.");
    res.redirect("/");
  }
};

exports.createEnquiry = async (req, res) => {
  try {
    const { fullName, email, subject, message } = req.body;

    await Enquiry.create({
      fullName,
      email,
      subject,
      message
    });

    req.flash("success", "Enquiry submitted successfully.");
    res.redirect("/contact");
  } catch (error) {
    console.error(error);
    req.flash("error", "Enquiry could not be submitted.");
    res.redirect("/contact");
  }
};

exports.updateEnquiryStatus = async (req, res) => {
  try {
    await Enquiry.findByIdAndUpdate(req.params.id, {
      status: req.body.status
    });

    req.flash("success", "Enquiry status updated.");
    res.redirect("/contact");
  } catch (error) {
    console.error(error);
    req.flash("error", "Enquiry could not be updated.");
    res.redirect("/contact");
  }
};

exports.deleteEnquiry = async (req, res) => {
  try {
    await Enquiry.findByIdAndDelete(req.params.id);

    req.flash("success", "Enquiry deleted.");
    res.redirect("/contact");
  } catch (error) {
    console.error(error);
    req.flash("error", "Enquiry could not be deleted.");
    res.redirect("/contact");
  }
};
