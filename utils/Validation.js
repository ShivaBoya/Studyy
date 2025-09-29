const validator = require("validator");


const validateSignupData = (req) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || firstName.trim().length < 2) {
    throw new Error("First name must be at least 2 characters long");
  }

  if (!lastName || lastName.trim().length < 2) {
    throw new Error("Last name must be at least 2 characters long");
  }

  if (!email || !validator.isEmail(email)) {
    throw new Error("Please provide a valid email address");
  }

  if (!password) {
    throw new Error("Password is required");
  }

  // Password strength check
  if (
    !validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
  ) {
    throw new Error(
      "Password must be at least 8 characters long and include 1 uppercase, 1 lowercase, 1 number, and 1 special character"
    );
  }

  return true;
};


const validateEditProfile = (req) => {
  // Allowed editable fields
  const allowedFields = [
    "firstName",
    "lastName",
    "photoUrl",
    "about",
    "skills",
    "age",
    "gender",
    "profileSettings",
    "notificationPreferences",
  ];

  const restrictedFields = ["email", "password", "_id", "createdAt", "updatedAt"];
  const keys = Object.keys(req.body);

  for (let key of keys) {
    if (restrictedFields.includes(key)) {
      throw new Error(`You cannot edit the field: ${key}`);
    }

    if (!allowedFields.includes(key)) {
      throw new Error(`Invalid field: ${key}`);
    }

    // Field-specific validation
    if (key === "age") {
      if (typeof req.body.age !== "number" || req.body.age < 0) {
        throw new Error("Invalid field: age must be a positive number");
      }
    }

    if (key === "gender") {
      if (!["Male", "Female", "Other"].includes(req.body.gender)) {
        throw new Error("Invalid field: gender");
      }
    }

    if (key === "photoUrl") {
      if (!validator.isURL(req.body.photoUrl)) {
        throw new Error("Invalid field: photoUrl must be a valid URL");
      }
    }

    if (key === "skills") {
      if (!Array.isArray(req.body.skills)) {
        throw new Error("Invalid field: skills must be an array of strings");
      }
    }

    if (key === "about") {
      if (typeof req.body.about !== "string" || req.body.about.length > 300) {
        throw new Error("Invalid field: about must be a string under 300 characters");
      }
    }
  }

  return true;
};

module.exports = { validateSignupData, validateEditProfile };
