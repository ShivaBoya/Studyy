const express = require("express");
const authRouter = express.Router();
const { validateSignupData } = require("../utils/Validation");
const User = require("../models/User");

authRouter.post("/signup", async (req, res) => {
  try {
    validateSignupData(req);

    const { firstName, lastName, email, password } = req.body;

    const emailClean = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: emailClean });
    if (existingUser) throw new Error("Email already exists");

    const user = new User({
      firstName,
      lastName,
      email: emailClean,
      password: password.trim(), 
    });

    const savedUser = await user.save();

    const token = savedUser.getJWT();

    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000), 
      httpOnly: true,
      secure: false, 
    });

    res.status(201).json({ message: "User registered successfully", data: savedUser });
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(400).send("ERROR: " + err.message);
  }
});



authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) throw new Error("Email and password are required");

    const emailClean = email.trim().toLowerCase();
    const passwordClean = password.trim();

    const user = await User.findOne({ email: emailClean });
    if (!user) throw new Error("Invalid credentials");

    const isPasswordValid = await user.matchPassword(passwordClean);
    if (!isPasswordValid) throw new Error("Invalid credentials");

    const token = user.getJWT();

    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000),
      httpOnly: true,
      secure: false,
    });

    res.status(200).json({ message: "Login successful", data: user });
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

authRouter.post("/logout", (req, res) => {
  res.cookie("token", null, { expires: new Date(Date.now()), httpOnly: true });
  res.send("Logout Successful!");
});

module.exports = authRouter;
