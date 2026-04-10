const mongoose = require("mongoose");
const Application = require("../models/application");
const Conversation = require("../models/conversation");
const Job = require("../models/job");

const userSelect = "name email avatar role companyName companyLogo";
const jobSelect = "title company location employer";

const populateConversation = (query) =>
  query
    .populate("job", jobSelect)
    .populate("jobseeker", userSelect)
    .populate("employer", userSelect)
    .populate("messages.sender", userSelect);

const findOrCreateConversation = async ({ jobId, jobseekerId, employerId }) => {
  let conversation = await Conversation.findOne({
    job: jobId,
    jobseeker: jobseekerId,
    employer: employerId,
  });

  if (!conversation) {
    conversation = await Conversation.create({
      job: jobId,
      jobseeker: jobseekerId,
      employer: employerId,
      messages: [],
    });
  }

  return conversation;
};

const canAccessConversation = (conversation, user) => {
  if (!conversation || !user) return false;

  return (
    conversation.jobseeker?._id?.toString() === user._id.toString() ||
    conversation.jobseeker?.toString() === user._id.toString() ||
    conversation.employer?._id?.toString() === user._id.toString() ||
    conversation.employer?.toString() === user._id.toString()
  );
};

// @desc    Start or open chat with employer for a job
// @route   POST /api/chats/start
// @access  Private (Jobseeker)
const startJobChat = async (req, res) => {
  try {
    const { jobId, message } = req.body;

    if (!jobId || !mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "A valid job ID is required",
      });
    }

    const text = message?.trim();
    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Message cannot be empty",
      });
    }

    const job = await Job.findById(jobId).select(jobSelect);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (job.employer.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot message yourself about your own job",
      });
    }

    const conversation = await findOrCreateConversation({
      jobId: job._id,
      jobseekerId: req.user._id,
      employerId: job.employer,
    });

    conversation.messages.push({
      sender: req.user._id,
      text,
    });
    conversation.unreadForEmployer = true;
    conversation.unreadForJobseeker = false;
    conversation.lastMessageAt = new Date();
    await conversation.save();

    const populatedConversation = await populateConversation(
      Conversation.findById(conversation._id),
    );

    res.status(201).json({
      success: true,
      message: "Message sent to employer",
      conversation: populatedConversation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: error.message,
    });
  }
};

// @desc    Get jobseeker conversation for a job
// @route   GET /api/chats/job/:jobId
// @access  Private (Jobseeker)
const getJobChat = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "A valid job ID is required",
      });
    }

    const conversation = await populateConversation(
      Conversation.findOne({
        job: jobId,
        jobseeker: req.user._id,
      }),
    );

    if (conversation) {
      conversation.unreadForJobseeker = false;
      await conversation.save();
    }

    res.status(200).json({
      success: true,
      conversation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load chat",
      error: error.message,
    });
  }
};

// @desc    Get employer conversation for an application
// @route   GET /api/chats/employer/application/:applicationId
// @access  Private (Employer)
const getEmployerApplicationChat = async (req, res) => {
  try {
    const { applicationId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(applicationId)) {
      return res.status(400).json({
        success: false,
        message: "A valid application ID is required",
      });
    }

    const application = await Application.findById(applicationId).populate(
      "job",
      jobSelect,
    );

    if (
      !application ||
      application.job?.employer?.toString() !== req.user._id.toString()
    ) {
      return res.status(404).json({
        success: false,
        message: "Application not found for your posted jobs",
      });
    }

    const conversation = await findOrCreateConversation({
      jobId: application.job._id,
      jobseekerId: application.applicant,
      employerId: req.user._id,
    });

    conversation.unreadForEmployer = false;
    await conversation.save();

    const populatedConversation = await populateConversation(
      Conversation.findById(conversation._id),
    );

    res.status(200).json({
      success: true,
      conversation: populatedConversation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load chat",
      error: error.message,
    });
  }
};

// @desc    Reply inside a conversation
// @route   POST /api/chats/:conversationId/messages
// @access  Private
const sendConversationMessage = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const text = req.body.message?.trim();

    if (!mongoose.Types.ObjectId.isValid(conversationId)) {
      return res.status(400).json({
        success: false,
        message: "A valid conversation ID is required",
      });
    }

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Message cannot be empty",
      });
    }

    const conversation = await Conversation.findById(conversationId);

    if (!canAccessConversation(conversation, req.user)) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    conversation.messages.push({
      sender: req.user._id,
      text,
    });
    conversation.lastMessageAt = new Date();

    if (req.user.role === "employer") {
      conversation.unreadForJobseeker = true;
      conversation.unreadForEmployer = false;
    } else {
      conversation.unreadForEmployer = true;
      conversation.unreadForJobseeker = false;
    }

    await conversation.save();

    const populatedConversation = await populateConversation(
      Conversation.findById(conversation._id),
    );

    res.status(201).json({
      success: true,
      message: "Message sent",
      conversation: populatedConversation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: error.message,
    });
  }
};

module.exports = {
  startJobChat,
  getJobChat,
  getEmployerApplicationChat,
  sendConversationMessage,
};
