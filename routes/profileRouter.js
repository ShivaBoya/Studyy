const express = require("express");
const userAuth = require("../middleware/UserAuth");
const { validateEditProfile } = require("../utils/Validation");
const profileRouter = express.Router();

// ✅ View profile
profileRouter.get("/profileview", userAuth, async (req, res) => {
  try {
    res.status(200).json({
      message: "Profile fetched successfully",
      data: req.user,
    });
  } catch (err) {
    res.status(400).json({ message: "Error fetching profile", error: err.message });
  }
});

// ✅ Edit profile
profileRouter.patch("/profileedit", userAuth, async (req, res) => {
  try {
    const isValid = validateEditProfile(req.body); // pass req.body only
    if (!isValid) throw new Error("Invalid profile data");

    const loggedInUser = req.user;

    const allowedFields = [
      "firstName",
      "lastName",
      "photoUrl",
      "about",
      "skills",
      "age",
      "gender",
    ];

    allowedFields.forEach((key) => {
      if (req.body[key] !== undefined) {
        loggedInUser[key] = req.body[key];
      }
    });

    await loggedInUser.save();

    res.status(200).json({
      message: `${loggedInUser.firstName}, your profile was updated successfully!`,
      data: loggedInUser,
    });
  } catch (err) {
    res.status(400).json({ message: "Invalid Edit", error: err.message });
  }
});

module.exports = profileRouter;
