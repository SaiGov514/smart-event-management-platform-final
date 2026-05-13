const bcrypt = require("bcrypt");
const User = require("../models/User");

exports.getRegister = (req, res) => {
  res.render("register", {
    title: "Register"
  });
};

exports.postRegister = async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;

    if (!fullName || !email || !password || !confirmPassword) {
      req.flash("error", "Please complete all fields.");
      return res.redirect("/register");
    }

    if (password !== confirmPassword) {
      req.flash("error", "Passwords do not match.");
      return res.redirect("/register");
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });

    if (existingUser) {
      req.flash("error", "An account with this email already exists.");
      return res.redirect("/register");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "user"
    });

    req.session.user = {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role
    };

    req.flash("success", "Account created successfully.");
    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    req.flash("error", "Registration failed.");
    res.redirect("/register");
  }
};

exports.getLogin = (req, res) => {
  res.render("login", {
    title: "Login"
  });
};

exports.postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      req.flash("error", "Email and password are required.");
      return res.redirect("/login");
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      req.flash("error", "Invalid email or password.");
      return res.redirect("/login");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      req.flash("error", "Invalid email or password.");
      return res.redirect("/login");
    }

    req.session.user = {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role
    };

    req.flash("success", "Logged in successfully.");
    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    req.flash("error", "Login failed.");
    res.redirect("/login");
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
};
