import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  MapPin,
  Building2,
  Briefcase,
  Bookmark,
  Loader2,
  CalendarClock,
  Clock3,
  Target,
  Users,
  Wallet,
  MessageSquare,
  Send,
} from "lucide-react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { useAuth } from "../../context/AuthContext";
import { getJobImage } from "../../utils/jobImages";
import { formatSalary } from "../../utils/formatSalary";

const formatDate = (date) => {
  if (!date) return "Open until filled";

  return new Date(date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatPostedDate = (date) => {
  if (!date) return "Recently posted";

  const diffMs = Date.now() - new Date(date).getTime();
  const diffDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));

  if (diffDays === 0) return "Posted today";
  if (diffDays === 1) return "Posted yesterday";
  if (diffDays < 7) return `Posted ${diffDays} days ago`;

  const weeks = Math.floor(diffDays / 7);
  return `Posted ${weeks} week${weeks > 1 ? "s" : ""} ago`;
};

const JobDetails = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [apiFailed, setApiFailed] = useState(false);
  const [applyLoading, setApplyLoading] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [conversation, setConversation] = useState(null);
  const [chatMessage, setChatMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(API_PATHS.JOBS.GET_BY_ID(jobId));
        setJob(res.data?.job || res.data);
        setApiFailed(false);
      } catch (error) {
        setJob(null);
        setApiFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  useEffect(() => {
    const fetchApplicationStatus = async () => {
      if (!isAuthenticated || user?.role !== "jobseeker" || !jobId) {
        setHasApplied(false);
        return;
      }

      try {
        const res = await axiosInstance.get(API_PATHS.APPLICATIONS.GET_STATUS(jobId));
        setHasApplied(Boolean(res.data?.hasApplied));
      } catch (error) {
        setHasApplied(false);
      }
    };

    fetchApplicationStatus();
  }, [isAuthenticated, jobId, user?.role]);

  useEffect(() => {
    const fetchSavedStatus = async () => {
      if (!isAuthenticated || user?.role !== "jobseeker" || !jobId) {
        setSaved(false);
        return;
      }

      try {
        const res = await axiosInstance.get(API_PATHS.SAVED_JOBS.STATUS(jobId));
        setSaved(Boolean(res.data?.isSaved));
      } catch (error) {
        setSaved(false);
      }
    };

    fetchSavedStatus();
  }, [isAuthenticated, jobId, user?.role]);

  useEffect(() => {
    const fetchConversation = async () => {
      if (!isAuthenticated || user?.role !== "jobseeker" || !jobId) {
        setConversation(null);
        return;
      }

      try {
        const res = await axiosInstance.get(API_PATHS.CHATS.GET_JOB_CHAT(jobId));
        setConversation(res.data?.conversation || null);
      } catch (error) {
        setConversation(null);
      }
    };

    fetchConversation();
  }, [isAuthenticated, jobId, user?.role]);

  const handleSaveToggle = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in as a jobseeker to save jobs");
      navigate("/login", { state: { from: location } });
      return;
    }

    if (user?.role !== "jobseeker") {
      toast.error("Only jobseekers can save jobs");
      return;
    }

    try {
      if (saved) {
        await axiosInstance.delete(API_PATHS.SAVED_JOBS.DELETE(jobId));
        setSaved(false);
        toast.success("Removed from saved jobs");
      } else {
        await axiosInstance.post(API_PATHS.SAVED_JOBS.SAVE, { jobId });
        setSaved(true);
        toast.success("Job saved to your profile");
      }
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to update saved job";
      toast.error(message);
    }
  };

  const handleApply = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in as a jobseeker to apply");
      navigate("/login", { state: { from: location } });
      return;
    }

    if (user?.role !== "jobseeker") {
      toast.error("Only jobseekers can apply for jobs");
      return;
    }

    if (hasApplied) {
      toast("You already applied for this job with this account");
      return;
    }

    try {
      setApplyLoading(true);

      const res = await axiosInstance.post(API_PATHS.APPLICATIONS.CREATE, {
        jobId,
      });

      setHasApplied(true);
      toast.success(res.data?.message || "Application submitted successfully");
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to submit application";

      if (error?.response?.status === 409) {
        setHasApplied(true);
      }

      toast.error(message);
    } finally {
      setApplyLoading(false);
    }
  };

  const handleSendMessage = async (event) => {
    event.preventDefault();

    if (!isAuthenticated) {
      toast.error("Please log in as a jobseeker to message employers");
      navigate("/login", { state: { from: location } });
      return;
    }

    if (user?.role !== "jobseeker") {
      toast.error("Only jobseekers can message employers about jobs");
      return;
    }

    const message = chatMessage.trim();
    if (!message) return;

    try {
      setChatLoading(true);
      const res = conversation?._id
        ? await axiosInstance.post(API_PATHS.CHATS.SEND_MESSAGE(conversation._id), {
            message,
          })
        : await axiosInstance.post(API_PATHS.CHATS.START, {
            jobId,
            message,
          });

      setConversation(res.data?.conversation || null);
      setChatMessage("");
      toast.success(res.data?.message || "Message sent to employer");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to send message to employer",
      );
    } finally {
      setChatLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
        <Header />
        <div className="flex min-h-[80vh] items-center justify-center">
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
            <Loader2 className="h-6 w-6 animate-spin" />
            Loading job details...
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
        <Header />
        <div className="mx-auto max-w-5xl px-4 py-12">
          <div className="rounded-3xl border border-slate-200/70 bg-white/85 p-10 text-center shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
            <h2 className="text-2xl font-bold">
              {apiFailed ? "Could not load this job" : "Job not found"}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-slate-500 dark:text-slate-400">
              {apiFailed
                ? "Please check that the backend server is running and try again."
                : "This job may have been removed by the employer."}
            </p>
            <button
              onClick={() => navigate("/find-jobs")}
              className="mt-6 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3 font-semibold"
            >
              Back to Jobs
            </button>
          </div>
        </div>
      </div>
    );
  }

  const skills = Array.isArray(job.skills) ? job.skills : [];
  const requirements =
    Array.isArray(job.requirements) && job.requirements.length > 0
      ? job.requirements
      : ["Requirements will be added soon."];
  const responsibilities =
    Array.isArray(job.responsibilities) && job.responsibilities.length > 0
      ? job.responsibilities
      : ["Responsibilities will be added soon."];
  const benefits =
    Array.isArray(job.benefits) && job.benefits.length > 0
      ? job.benefits
      : ["Benefits and perks will be shared by the employer."];
  const isJobseeker = user?.role === "jobseeker";
  const currentUserId = user?._id || user?.id;
  const jobImage = getJobImage(job);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <Header />

      <div className="relative">
        <div className="absolute inset-0">
          <div className="absolute -top-16 left-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute top-24 right-10 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 py-10">
          <button
            onClick={() => navigate("/find-jobs")}
            className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Jobs
          </button>

          {apiFailed && (
            <div className="mb-6 rounded-2xl border border-yellow-300/60 bg-yellow-100/90 px-4 py-3 text-yellow-800 dark:border-yellow-400/20 dark:bg-yellow-500/10 dark:text-yellow-200">
              Could not load this job from the database. Please check the
              backend server and try again.
            </div>
          )}

          <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/85 shadow-xl shadow-slate-200/40 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-none">
            <div className="relative min-h-[360px] p-6 md:p-8">
              <img
                src={jobImage}
                alt={`${job.category || job.title || "Job"} workspace`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-slate-950/88 via-slate-900/55 to-slate-950/12 dark:from-slate-950/95 dark:via-slate-950/75 dark:to-slate-950/20" />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/88 to-transparent dark:from-slate-950" />

              <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div>
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Live hiring
                  </span>
                  {job.openings ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/80 px-3 py-1 text-xs text-slate-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                      <Users className="h-3.5 w-3.5" />
                      {job.openings} opening
                      {Number(job.openings) > 1 ? "s" : ""}
                    </span>
                  ) : null}
                </div>

                <h1 className="max-w-3xl text-3xl font-black md:text-5xl">
                  {job.title}
                </h1>

                <div className="mt-4 space-y-3 text-slate-100 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-cyan-300" />
                    <span>{job.company || "Company Name"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-cyan-300" />
                    <span>{job.location || "Location not specified"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-fuchsia-300" />
                    <span>{job.jobType || "Not specified"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Wallet className="h-4 w-4 text-emerald-300" />
                    <span>{formatSalary(job.salary)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-yellow-300" />
                    <span>
                      {formatPostedDate(job.createdAt || job.postedAt)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-blue-300" />
                    <span>{job.experienceLevel || "Any Level"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <CalendarClock className="h-4 w-4 text-amber-300" />
                    <span>
                      Apply by {formatDate(job.applicationDeadline)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.category && (
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-700 dark:text-cyan-300">
                      {job.category}
                    </span>
                  )}
                  {job.jobType && (
                    <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-300">
                      {job.jobType}
                    </span>
                  )}
                </div>

                {skills.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-white/80 px-3 py-1 text-xs text-slate-700 dark:bg-white/10 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

                {isJobseeker ? (
                  <div className="flex gap-3">
                    <button
                      onClick={handleSaveToggle}
                      className={`rounded-2xl px-4 py-3 transition ${
                        saved
                          ? "bg-cyan-500/20 text-cyan-300"
                          : "border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15"
                      }`}
                      aria-label={saved ? "Remove saved job" : "Save job"}
                    >
                      <Bookmark className="h-5 w-5" />
                    </button>

                    <button
                      onClick={handleApply}
                      disabled={applyLoading || hasApplied}
                      className="rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3 font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {applyLoading
                        ? "Applying..."
                        : hasApplied
                          ? "Applied"
                          : "Apply Now"}
                    </button>
                  </div>
                ) : !isAuthenticated ? (
                  <div className="max-w-xs rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-6 text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                    Browse job details publicly. Login as a jobseeker to save
                    this role or submit an application.
                  </div>
                ) : (
                  <div className="max-w-xs rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4 text-sm leading-6 text-cyan-800 dark:text-cyan-100">
                    Employer account: candidate actions are hidden for this
                    role.
                  </div>
                )}
              </div>
            </div>

            {isJobseeker && (
              <section className="border-t border-slate-200/70 bg-slate-50/80 p-6 dark:border-white/10 dark:bg-slate-950/25 md:p-8">
                <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                  <div>
                    <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-sm font-bold text-cyan-700 dark:text-cyan-200">
                      <MessageSquare className="h-4 w-4" />
                      Employer chat
                    </p>
                    <h2 className="mt-3 text-2xl font-black">
                      Ask a question before applying
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                      Send a quick message about the role, interview process, or
                      required skills. Replies will appear in this thread.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/70 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
                    {conversation?.messages?.length > 0 && (
                      <div className="mb-4 max-h-56 space-y-3 overflow-y-auto pr-1">
                        {conversation.messages.slice(-4).map((message) => {
                          const senderId =
                            message.sender?._id || message.sender || "";
                          const mine =
                            senderId.toString() === currentUserId?.toString();

                          return (
                            <div
                              key={message._id || message.createdAt}
                              className={`flex ${mine ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                                  mine
                                    ? "bg-cyan-400 text-slate-950"
                                    : "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200"
                                }`}
                              >
                                <p>{message.text}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <form onSubmit={handleSendMessage}>
                      <textarea
                        value={chatMessage}
                        onChange={(event) => setChatMessage(event.target.value)}
                        rows={3}
                        maxLength={1000}
                        placeholder="Write your message to the employer..."
                        className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-400/50 dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
                      />
                      <button
                        type="submit"
                        disabled={chatLoading || !chatMessage.trim()}
                        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-5 py-3 text-sm font-black text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {chatLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                        Send message
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            )}

            <div className="grid gap-6 p-6 md:grid-cols-2 md:p-8">
              <div className="rounded-3xl border border-slate-200/70 bg-slate-50/90 p-6 dark:border-white/10 dark:bg-slate-900/40">
                <h2 className="text-xl font-semibold">Job Description</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {job.description || "No description available."}
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200/70 bg-slate-50/90 p-6 dark:border-white/10 dark:bg-slate-900/40">
                <h2 className="text-xl font-semibold">Requirements</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  {requirements.map((item, index) => (
                    <li key={index} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200/70 bg-slate-50/90 p-6 dark:border-white/10 dark:bg-slate-900/40">
              <h2 className="text-xl font-semibold">Responsibilities</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {responsibilities.map((item, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-fuchsia-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200/70 bg-slate-50/90 p-6 dark:border-white/10 dark:bg-slate-900/40">
              <h2 className="text-xl font-semibold">Benefits</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {benefits.map((item, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
