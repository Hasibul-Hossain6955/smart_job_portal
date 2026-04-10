const User = require("../models/User");
const Job = require("../models/job");
const Application = require("../models/application");

// @desc    Get public platform analytics summary
// @route   GET /api/analytics/summary
// @access  Public
const getAnalyticsSummary = async (req, res) => {
  try {
    const [
      totalUsers,
      activeCandidates,
      activeEmployers,
      totalJobs,
      openPositions,
      remoteJobs,
      totalApplications,
      successfulHires,
      interviewsScheduled,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "jobseeker" }),
      User.countDocuments({ role: "employer" }),
      Job.countDocuments(),
      Job.countDocuments({ status: "active" }),
      Job.countDocuments({ jobType: "Remote", status: "active" }),
      Application.countDocuments(),
      Application.countDocuments({ status: "Accepted" }),
      Application.countDocuments({ status: "Interview" }),
    ]);

    const matchRate = totalApplications
      ? Math.round((successfulHires / totalApplications) * 100)
      : 0;

    res.status(200).json({
      success: true,
      summary: {
        totalUsers,
        activeCandidates,
        activeEmployers,
        totalJobs,
        openPositions,
        remoteJobs,
        totalApplications,
        successfulHires,
        interviewsScheduled,
        matchRate,
        refreshedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load analytics summary",
      error: error.message,
    });
  }
};

module.exports = {
  getAnalyticsSummary,
};
