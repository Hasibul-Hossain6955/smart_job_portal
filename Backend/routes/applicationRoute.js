const express = require("express");
const {
  applyToJob,
  getApplicationStatus,
  getMyApplications,
  getJobseekerNotifications,
  markJobseekerNotificationRead,
  getEmployerApplications,
  markEmployerApplicationRead,
  updateApplicationStatus,
} = require("../controllers/applicationController");
const { protect, authorizeRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", protect, authorizeRoles("jobseeker"), applyToJob);
router.get(
  "/my-applications",
  protect,
  authorizeRoles("jobseeker"),
  getMyApplications,
);
router.get(
  "/jobseeker/notifications",
  protect,
  authorizeRoles("jobseeker"),
  getJobseekerNotifications,
);
router.patch(
  "/jobseeker/notifications/:applicationId/read",
  protect,
  authorizeRoles("jobseeker"),
  markJobseekerNotificationRead,
);
router.get(
  "/job/:jobId/status",
  protect,
  authorizeRoles("jobseeker"),
  getApplicationStatus,
);
router.get(
  "/employer",
  protect,
  authorizeRoles("employer"),
  getEmployerApplications,
);
router.patch(
  "/:applicationId/read",
  protect,
  authorizeRoles("employer"),
  markEmployerApplicationRead,
);
router.patch(
  "/:applicationId/status",
  protect,
  authorizeRoles("employer"),
  updateApplicationStatus,
);

module.exports = router;
