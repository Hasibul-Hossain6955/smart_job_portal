const express = require("express");
const {
  register,
  login,
  googleAuth,
  getMe,
  updateProfile,
} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");
const {
  cloudinary,
  isCloudinaryConfigured,
} = require("../config/cloudinary");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/google", googleAuth);
router.get("/me", protect, getMe);
router.put("/update-profile", protect, updateProfile);

const uploadToCloudinary = (file) => {
  const isPdf = file.mimetype === "application/pdf";

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "smart-job-portal",
        resource_type: isPdf ? "raw" : "image",
        use_filename: true,
        unique_filename: true,
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result);
      },
    );

    stream.end(file.buffer);
  });
};

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    if (!isCloudinaryConfigured()) {
      return res.status(500).json({
        message: "Cloudinary upload is not configured on the server",
      });
    }

    const result = await uploadToCloudinary(req.file);

    return res.status(200).json({
      message: "File uploaded successfully",
      fileUrl: result.secure_url,
      filename: result.original_filename,
      publicId: result.public_id,
      resourceType: result.resource_type,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
