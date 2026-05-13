const ensureAuthenticated = (req, res, next) => {
  if (!req.session.user) {
    req.flash("error", "Please log in first.");
    return res.redirect("/login");
  }

  next();
};

const ensureAdmin = (req, res, next) => {
  if (!req.session.user) {
    req.flash("error", "Please log in first.");
    return res.redirect("/login");
  }

  if (req.session.user.role !== "admin") {
    req.flash("error", "Admin access required.");
    return res.redirect("/dashboard");
  }

  next();
};

const redirectIfAuthenticated = (req, res, next) => {
  if (req.session.user) {
    return res.redirect("/dashboard");
  }

  next();
};

module.exports = {
  ensureAuthenticated,
  ensureAdmin,
  redirectIfAuthenticated
};
