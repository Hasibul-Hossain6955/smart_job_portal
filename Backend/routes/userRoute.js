const express = require("express");
const {
  updateProfile,
  updatePassword,
  deleteResume,
  getPublicProfile,
} = require("../controllers/userController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.put("/profile", protect, updateProfile);
router.put("/update-password", protect, updatePassword);
router.delete("/resume", protect, deleteResume);
router.get("/:id/public", getPublicProfile);

module.exports = router;
