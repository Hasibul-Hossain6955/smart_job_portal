const mongoose = require("mongoose");
const SavedJob = require("../models/saveedJob");
const Job = require("../models/job");

const formatSavedJob = (savedJob) => {
  const job = savedJob.job?.toObject ? savedJob.job.toObject() : savedJob.job;

  return {
    ...job,
    savedJobId: savedJob._id,
    savedAt: savedJob.createdAt,
  };
};

// @desc    Save a job for current jobseeker
// @route   POST /api/saved-jobs
// @access  Private (Jobseeker)
const saveJob = async (req, res) => {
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

    const savedJob = await SavedJob.findOneAndUpdate(
      {
        jobseeker: req.user._id,
        job: jobId,
      },
      {
        jobseeker: req.user._id,
        job: jobId,
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    ).populate("job");

    res.status(200).json({
      success: true,
      message: "Job saved successfully",
      savedJob: formatSavedJob(savedJob),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to save job",
      error: error.message,
    });
  }
};

// @desc    Get saved jobs for current jobseeker
// @route   GET /api/saved-jobs
// @access  Private (Jobseeker)
const getSavedJobs = async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({ jobseeker: req.user._id })
      .populate("job")
      .sort({ createdAt: -1 });

    const jobs = savedJobs
      .filter((savedJob) => savedJob.job)
      .map(formatSavedJob);

    res.status(200).json({
      success: true,
      count: jobs.length,
      savedJobIds: jobs.map((job) => job._id.toString()),
      savedJobs: jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch saved jobs",
      error: error.message,
    });
  }
};

// @desc    Check if current jobseeker saved a job
// @route   GET /api/saved-jobs/:jobId/status
// @access  Private (Jobseeker)
const getSavedJobStatus = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "A valid job ID is required",
      });
    }

    const savedJob = await SavedJob.findOne({
      jobseeker: req.user._id,
      job: jobId,
    });

    res.status(200).json({
      success: true,
      isSaved: Boolean(savedJob),
      savedJob,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch saved status",
      error: error.message,
    });
  }
};

// @desc    Remove a saved job
// @route   DELETE /api/saved-jobs/:jobId
// @access  Private (Jobseeker)
const removeSavedJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "A valid job ID is required",
      });
    }

    await SavedJob.findOneAndDelete({
      jobseeker: req.user._id,
      job: jobId,
    });

    res.status(200).json({
      success: true,
      message: "Saved job removed",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to remove saved job",
      error: error.message,
    });
  }
};

module.exports = {
  saveJob,
  getSavedJobs,
  getSavedJobStatus,
  removeSavedJob,
};
