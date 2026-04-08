const jwt = require("jsonwebtoken");
const User = require("../models/User");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "60d",
  });
};

const buildUserResponse = (user, includeToken = true) => {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar || "",
    resume: user.resume || "",
    companyName: user.companyName || "",
    companyDescription: user.companyDescription || "",
    companyLogo: user.companyLogo || "",
    location: user.location || "",
    bio: user.bio || "",
    ...(includeToken ? { token: generateToken(user._id) } : {}),
  };
};

// @desc Register user
// @route POST /api/auth/register
// @access Public
exports.register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      avatar,
      role,
      companyName,
      companyDescription,
      companyLogo,
      location,
      bio,
    } = req.body;

    const trimmedName = name?.trim();
    const trimmedEmail = email?.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !password || !role) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    if (!["jobseeker", "employer"].includes(role)) {
      return res.status(400).json({ message: "Invalid role selected" });
    }

    const userExists = await User.findOne({ email: trimmedEmail });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const userData = {
      name: trimmedName,
      email: trimmedEmail,
      password,
      role,
      avatar: avatar || "",
      location: location?.trim() || "",
      bio: bio?.trim() || "",
    };

    if (role === "employer") {
      userData.companyName = companyName?.trim() || "";
      userData.companyDescription = companyDescription?.trim() || "";
      userData.companyLogo = companyLogo?.trim() || "";
    }

    const user = await User.create(userData);

    return res.status(201).json(buildUserResponse(user, true));
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// @desc Login user
// @route POST /api/auth/login
// @access Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const trimmedEmail = email?.trim().toLowerCase();

    if (!trimmedEmail || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: trimmedEmail });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    return res.status(200).json(buildUserResponse(user, true));
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// @desc Get current logged in user
// @route GET /api/auth/me
// @access Private
exports.getMe = async (req, res) => {
  try {
    return res.status(200).json(buildUserResponse(req.user, false));
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// @desc Update current user profile
// @route PUT /api/auth/update-profile
// @access Private
exports.updateProfile = async (req, res) => {
  try {
    const {
      name,
      avatar,
      location,
      bio,
      companyName,
      companyDescription,
      companyLogo,
      resume,
    } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = name?.trim() ?? user.name;
    user.avatar = avatar ?? user.avatar;
    user.location = location?.trim() ?? user.location;
    user.bio = bio?.trim() ?? user.bio;
    user.resume = resume ?? user.resume;

    if (user.role === "employer") {
      user.companyName = companyName?.trim() ?? user.companyName;
      user.companyDescription =
        companyDescription?.trim() ?? user.companyDescription;
      user.companyLogo = companyLogo?.trim() ?? user.companyLogo;
    }

    const updatedUser = await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      user: buildUserResponse(updatedUser, false),
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
