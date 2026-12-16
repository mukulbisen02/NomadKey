const express = require("express");
const router = express.Router();
const asyncWrep = require("../utilitys/asyncWrep.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");

router.get("/profile", (req, res) => {
  if (!req.isAuthenticated()) {
    req.flash("error", "Please log in to view your profile.");
    return res.redirect("/login");
  }

  return res.render("users/profile.ejs", { user: req.user });
});

router.get("/dashboard", (req, res) => {
  if (!req.isAuthenticated()) {
    req.flash("error", "Please log in to access your dashboard.");
    return res.redirect("/login");
  }

  return res.render("users/dashboard.ejs", { user: req.user });
});

router
  .route("/signup")
  .get(userController.renderSignupForm)
  .post(asyncWrep(userController.signUp));

router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login,
  );

router.get("/logout", userController.logOut);

module.exports = router;
