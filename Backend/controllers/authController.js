const jwt = require("jsonwebtoken");
const https = require("https");
const User = require("../models/User");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "60d",
  });
};

const buildUserResponse = (user, includeToken = true) => {
  const response = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar || "",
    companyName: user.companyName || "",
    companyDescription: user.companyDescription || "",
    companyLogo: user.companyLogo || "",
    location: user.location || "",
    bio: user.bio || "",
    authProvider: user.authProvider || "local",
    emailVerified: !!user.emailVerified,
    ...(includeToken ? { token: generateToken(user._id) } : {}),
  };

  if (user.role === "jobseeker") {
    response.resume = user.resume || "";
  }

  return response;
};

const validRoles = ["jobseeker", "employer"];

const verifyGoogleIdToken = (idToken) => {
  const googleClientId = process.env.GOOGLE_CLIENT_ID;

  if (!googleClientId) {
    const error = new Error("Google login is not configured on the server");
    error.statusCode = 500;
    throw error;
  }

  const url = `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(
    idToken,
  )}`;

  return new Promise((resolve, reject) => {
    https
      .get(url, (response) => {
        let body = "";

        response.on("data", (chunk) => {
          body += chunk;
        });

        response.on("end", () => {
          try {
            const payload = JSON.parse(body);

            if (response.statusCode !== 200) {
              const error = new Error(payload.error_description || "Invalid Google token");
              error.statusCode = 401;
              reject(error);
              return;
            }

            if (payload.aud !== googleClientId) {
              const error = new Error("Google token audience does not match this app");
              error.statusCode = 401;
              reject(error);
              return;
            }

            if (payload.email_verified !== "true" && payload.email_verified !== true) {
              const error = new Error("Google email is not verified");
              error.statusCode = 401;
              reject(error);
              return;
            }

            resolve(payload);
          } catch (error) {
            reject(error);
          }
        });
      })
      .on("error", reject);
  });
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

    if (!validRoles.includes(role)) {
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
      authProvider: "local",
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

// @desc Sign in or sign up with Google
// @route POST /api/auth/google
// @access Public
exports.googleAuth = async (req, res) => {
  try {
    const { credential, role } = req.body;

    if (!credential) {
      return res.status(400).json({ message: "Google credential is required" });
    }

    const selectedRole = validRoles.includes(role) ? role : "jobseeker";
    const googleUser = await verifyGoogleIdToken(credential);
    const email = googleUser.email?.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({ message: "Google account email is missing" });
    }

    let user = await User.findOne({
      $or: [{ email }, { googleId: googleUser.sub }],
    });

    if (user) {
      let changed = false;

      if (!user.googleId) {
        user.googleId = googleUser.sub;
        changed = true;
      }

      if (user.authProvider !== "google") {
        user.authProvider = user.password ? "local" : "google";
        changed = true;
      }

      if (!user.emailVerified) {
        user.emailVerified = true;
        changed = true;
      }

      if (!user.avatar && googleUser.picture) {
        user.avatar = googleUser.picture;
        changed = true;
      }

      if (changed) {
        await user.save();
      }

      return res.status(200).json(buildUserResponse(user, true));
    }

    user = await User.create({
      name: googleUser.name || email.split("@")[0],
      email,
      role: selectedRole,
      authProvider: "google",
      googleId: googleUser.sub,
      emailVerified: true,
      avatar: googleUser.picture || "",
    });

    return res.status(201).json(buildUserResponse(user, true));
  } catch (err) {
    return res.status(err.statusCode || 500).json({ message: err.message });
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
    if (user.role === "jobseeker") {
      user.resume = resume ?? user.resume;
    }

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
