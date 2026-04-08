const fs = require("fs");
const path = require("path");
const User = require("../models/User");

// @desc Update logged-in user profile
// @route PUT /api/users/profile
// @access Private
exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const {
      name,
      avatar,
      resume,
      companyName,
      companyDescription,
      companyLogo,
    } = req.body;

    if (name !== undefined) user.name = name;
    if (avatar !== undefined) user.avatar = avatar;
    if (resume !== undefined) user.resume = resume;

    if (user.role === "employer") {
      if (companyName !== undefined) user.companyName = companyName;
      if (companyDescription !== undefined) {
        user.companyDescription = companyDescription;
      }
      if (companyLogo !== undefined) user.companyLogo = companyLogo;
    }

    const updatedUser = await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        avatar: updatedUser.avatar || "",
        resume: updatedUser.resume || "",
        companyName: updatedUser.companyName || "",
        companyDescription: updatedUser.companyDescription || "",
        companyLogo: updatedUser.companyLogo || "",
      },
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// @desc Update password
// @route PUT /api/users/update-password
// @access Private
exports.updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Current password and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        message: "New password must be at least 6 characters",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// @desc Delete resume file path from DB and optionally local file
// @route DELETE /api/users/resume
// @access Private
exports.deleteResume = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "jobseeker") {
      return res
        .status(403)
        .json({ message: "Only jobseekers can delete resumes" });
    }

    if (!user.resume) {
      return res.status(400).json({ message: "No resume found" });
    }

    const resumeUrl = user.resume;
    const filename = resumeUrl.split("/uploads/")[1];

    if (filename) {
      const filePath = path.join(__dirname, "../uploads", filename);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    user.resume = "";
    await user.save();

    return res.status(200).json({ message: "Resume deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// @desc Get public profile by user id
// @route GET /api/users/:id/public
// @access Public
exports.getPublicProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select(
      "name email role avatar resume companyName companyDescription companyLogo createdAt",
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
