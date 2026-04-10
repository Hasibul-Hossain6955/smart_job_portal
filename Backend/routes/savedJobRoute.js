const express = require("express");
const {
  saveJob,
  getSavedJobs,
  getSavedJobStatus,
  removeSavedJob,
} = require("../controllers/savedJobController");
const { protect, authorizeRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("jobseeker"), getSavedJobs);
router.post("/", protect, authorizeRoles("jobseeker"), saveJob);
router.get(
  "/:jobId/status",
  protect,
  authorizeRoles("jobseeker"),
  getSavedJobStatus,
);
router.delete("/:jobId", protect, authorizeRoles("jobseeker"), removeSavedJob);

module.exports = router;
