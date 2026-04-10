const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    resume: {
      type: String, // URL or file path
    },
    status: {
      type: String,
      enum: ["Applied", "In Review", "Interview", "Rejected", "Accepted"],
      default: "Applied",
    },
    employerUnread: {
      type: Boolean,
      default: true,
    },
    applicantUnread: {
      type: Boolean,
      default: false,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
    interviewDate: {
      type: Date,
      default: null,
    },
    interviewMessage: {
      type: String,
      default: "",
      trim: true,
    },
    rejectionReason: {
      type: String,
      default: "",
      trim: true,
    },
    statusHistory: [
      {
        status: {
          type: String,
          enum: ["Applied", "In Review", "Interview", "Rejected", "Accepted"],
          required: true,
        },
        message: {
          type: String,
          default: "",
          trim: true,
        },
        changedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true },
);

applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);
