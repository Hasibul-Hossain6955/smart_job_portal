const mongoose = require("mongoose");
const Application = require("../models/application");
const Job = require("../models/job");

const applicantSelect =
  "name email avatar location bio resume role createdAt updatedAt";

const employerJobSelect =
  "title company location category jobType salary experienceLevel openings applicationDeadline employer";

const statusMessages = {
  Applied: "Your application was submitted successfully.",
  "In Review": "The employer started reviewing your application.",
  Interview: "The employer invited you to the interview stage.",
  Rejected: "The employer updated your application as rejected.",
  Accepted: "Congratulations. The employer accepted your application.",
};

const buildStatusHistoryItem = (status, message = "") => ({
  status,
  message: message || statusMessages[status] || "Application status updated.",
  changedAt: new Date(),
});

// @desc    Apply to a job
// @route   POST /api/applications
// @access  Private (Jobseeker)
const applyToJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId || !mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "A valid job ID is required",
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user._id,
    });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message: "You have already applied for this job",
        application: existingApplication,
      });
    }

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      resume: req.user.resume || "",
      statusHistory: [
        buildStatusHistoryItem(
          "Applied",
          "You submitted your application for this job.",
        ),
      ],
    });

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already applied for this job",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to submit application",
      error: error.message,
    });
  }
};

// @desc    Check current user's application status for a job
// @route   GET /api/applications/job/:jobId/status
// @access  Private (Jobseeker)
const getApplicationStatus = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "A valid job ID is required",
      });
    }

    const application = await Application.findOne({
      job: jobId,
      applicant: req.user._id,
    });

    res.status(200).json({
      success: true,
      hasApplied: Boolean(application),
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch application status",
      error: error.message,
    });
  }
};

// @desc    Get applications for current jobseeker
// @route   GET /api/applications/my-applications
// @access  Private (Jobseeker)
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      applicant: req.user._id,
    })
      .populate("job")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
      error: error.message,
    });
  }
};

// @desc    Get unread/read application updates for current jobseeker
// @route   GET /api/applications/jobseeker/notifications
// @access  Private (Jobseeker)
const getJobseekerNotifications = async (req, res) => {
  try {
    const applications = await Application.find({
      applicant: req.user._id,
      status: { $ne: "Applied" },
    })
      .populate("job")
      .sort({ applicantUnread: -1, reviewedAt: -1, updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      unreadCount: applications.filter((item) => item.applicantUnread).length,
      notifications: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch jobseeker notifications",
      error: error.message,
    });
  }
};

// @desc    Mark one jobseeker application notification as read
// @route   PATCH /api/applications/jobseeker/notifications/:applicationId/read
// @access  Private (Jobseeker)
const markJobseekerNotificationRead = async (req, res) => {
  try {
    const { applicationId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(applicationId)) {
      return res.status(400).json({
        success: false,
        message: "A valid application ID is required",
      });
    }

    const application = await Application.findOne({
      _id: applicationId,
      applicant: req.user._id,
    }).populate("job");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    application.applicantUnread = false;
    await application.save();

    const populatedApplication = await Application.findById(application._id)
      .populate("job");

    res.status(200).json({
      success: true,
      message: "Notification marked as read",
      notification: populatedApplication,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to mark notification as read",
      error: error.message,
    });
  }
};

// @desc    Get applications for jobs posted by current employer
// @route   GET /api/applications/employer
// @access  Private (Employer)
const getEmployerApplications = async (req, res) => {
  try {
    const employerJobs = await Job.find({ employer: req.user._id }).select("_id");
    const jobIds = employerJobs.map((job) => job._id);

    const applications = await Application.find({ job: { $in: jobIds } })
      .populate("job", employerJobSelect)
      .populate("applicant", applicantSelect)
      .sort({ employerUnread: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      unreadCount: applications.filter((item) => item.employerUnread).length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch employer applications",
      error: error.message,
    });
  }
};

const findEmployerApplication = async (applicationId, employerId) => {
  if (!mongoose.Types.ObjectId.isValid(applicationId)) {
    return null;
  }

  const application = await Application.findById(applicationId)
    .populate("job", employerJobSelect)
    .populate("applicant", applicantSelect);

  if (
    !application ||
    !application.job?.employer ||
    application.job.employer.toString() !== employerId.toString()
  ) {
    return null;
  }

  return application;
};

// @desc    Mark an employer application notification as read
// @route   PATCH /api/applications/:applicationId/read
// @access  Private (Employer)
const markEmployerApplicationRead = async (req, res) => {
  try {
    const application = await findEmployerApplication(
      req.params.applicationId,
      req.user._id,
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found for your posted jobs",
      });
    }

    application.employerUnread = false;
    await application.save();

    const populatedApplication = await Application.findById(application._id)
      .populate("job", employerJobSelect)
      .populate("applicant", applicantSelect);

    res.status(200).json({
      success: true,
      message: "Notification marked as read",
      application: populatedApplication,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to mark notification as read",
      error: error.message,
    });
  }
};

// @desc    Update candidate review status for employer-owned job application
// @route   PATCH /api/applications/:applicationId/status
// @access  Private (Employer)
const updateApplicationStatus = async (req, res) => {
  try {
    const { status, interviewDate, interviewMessage, rejectionReason } = req.body;
    const allowedStatuses = ["In Review", "Interview", "Rejected", "Accepted"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status",
      });
    }

    const application = await findEmployerApplication(
      req.params.applicationId,
      req.user._id,
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found for your posted jobs",
      });
    }

    const statusChanged = application.status !== status;
    application.status = status;
    application.employerUnread = false;
    application.applicantUnread = true;
    application.reviewedAt = new Date();
    let timelineMessage = statusMessages[status];

    if (status === "Interview") {
      application.interviewDate = interviewDate || null;
      application.interviewMessage =
        interviewMessage || "The employer would like to schedule an interview.";
      application.rejectionReason = "";
      timelineMessage = application.interviewMessage;
    }

    if (status === "Rejected") {
      application.rejectionReason =
        rejectionReason || "The employer moved forward with other candidates.";
      application.interviewDate = null;
      application.interviewMessage = "";
      timelineMessage = application.rejectionReason;
    }

    if (status === "Accepted" || status === "In Review") {
      application.rejectionReason = "";
      application.interviewDate = null;
      application.interviewMessage = "";
    }

    if (statusChanged) {
      application.statusHistory.push(buildStatusHistoryItem(status, timelineMessage));
    }

    await application.save();

    const populatedApplication = await Application.findById(application._id)
      .populate("job", employerJobSelect)
      .populate("applicant", applicantSelect);

    res.status(200).json({
      success: true,
      message: `Application moved to ${status}`,
      application: populatedApplication,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update application status",
      error: error.message,
    });
  }
};

module.exports = {
  applyToJob,
  getApplicationStatus,
  getMyApplications,
  getJobseekerNotifications,
  markJobseekerNotificationRead,
  getEmployerApplications,
  markEmployerApplicationRead,
  updateApplicationStatus,
};
