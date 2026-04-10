const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
  },
  { timestamps: true },
);

const conversationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    jobseeker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    employer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    messages: [messageSchema],
    unreadForEmployer: {
      type: Boolean,
      default: false,
    },
    unreadForJobseeker: {
      type: Boolean,
      default: false,
    },
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

conversationSchema.index({ job: 1, jobseeker: 1, employer: 1 }, { unique: true });
conversationSchema.index({ employer: 1, unreadForEmployer: 1, lastMessageAt: -1 });
conversationSchema.index({ jobseeker: 1, unreadForJobseeker: 1, lastMessageAt: -1 });

module.exports = mongoose.model("Conversation", conversationSchema);
