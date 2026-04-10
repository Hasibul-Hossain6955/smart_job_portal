const express = require("express");
const {
  getEmployerApplicationChat,
  getJobChat,
  sendConversationMessage,
  startJobChat,
} = require("../controllers/chatController");
const { protect, authorizeRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/start", protect, authorizeRoles("jobseeker"), startJobChat);
router.get("/job/:jobId", protect, authorizeRoles("jobseeker"), getJobChat);
router.get(
  "/employer/application/:applicationId",
  protect,
  authorizeRoles("employer"),
  getEmployerApplicationChat,
);
router.post("/:conversationId/messages", protect, sendConversationMessage);

module.exports = router;
