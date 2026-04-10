import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  User,
  Mail,
  MapPin,
  FileText,
  Briefcase,
  CalendarClock,
  Edit3,
  Bookmark,
  Search,
  ArrowRight,
  Sparkles,
  Download,
  CheckCircle2,
  Circle,
  ShieldCheck,
  Clock3,
  MessageSquare,
  XCircle,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { getErrorMessage } from "../../utils/helper";
import { getJobImage } from "../../utils/jobImages";

const formatRole = (role) => {
  if (!role) return "Jobseeker";
  return role.charAt(0).toUpperCase() + role.slice(1);
};

const formatDateTime = (date) => {
  if (!date) return "Not scheduled";

  return new Date(date).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

const statusStyles = {
  Applied: "border-cyan-400/20 bg-cyan-500/10 text-cyan-200",
  "In Review": "border-blue-400/20 bg-blue-500/10 text-blue-200",
  Interview: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200",
  Rejected: "border-red-400/20 bg-red-500/10 text-red-200",
  Accepted: "border-violet-400/20 bg-violet-500/10 text-violet-200",
};

const applicationSteps = [
  "Applied",
  "In Review",
  "Interview",
  "Accepted",
];

const statusIcons = {
  Applied: CheckCircle2,
  "In Review": Clock3,
  Interview: MessageSquare,
  Accepted: BadgeCheck,
  Rejected: XCircle,
};

const getEmployerUpdateMessage = (application) => {
  if (!application) return "";

  if (application.status === "Interview") {
    return (
      application.interviewMessage ||
      "The employer would like to schedule an interview."
    );
  }

  if (application.status === "Rejected") {
    return (
      application.rejectionReason ||
      "The employer moved forward with other candidates."
    );
  }

  if (application.status === "Accepted") {
    return "Congratulations. The employer accepted your application.";
  }

  if (application.status === "In Review") {
    return "The employer is reviewing your application now.";
  }

  return "Your application was submitted successfully.";
};

const buildTimeline = (application) => {
  if (!application) return [];

  const history = Array.isArray(application.statusHistory)
    ? application.statusHistory
    : [];
  const historyByStatus = history.reduce((acc, item) => {
    if (item?.status) acc[item.status] = item;
    return acc;
  }, {});
  const currentStatus = application.status || "Applied";
  const steps =
    currentStatus === "Rejected"
      ? ["Applied", "In Review", "Rejected"]
      : applicationSteps;
  const currentIndex = steps.indexOf(currentStatus);
  const activeIndex =
    currentIndex >= 0
      ? currentIndex
      : currentStatus === "Rejected"
        ? steps.length - 1
        : 0;

  return steps.map((status, index) => {
    const historyItem = historyByStatus[status];
    const isCurrent = status === currentStatus;
    const isComplete = index <= activeIndex;
    const fallbackDate =
      status === "Applied"
        ? application.createdAt
        : isCurrent
          ? application.reviewedAt || application.updatedAt
          : null;

    return {
      status,
      isCurrent,
      isComplete,
      changedAt: historyItem?.changedAt || fallbackDate,
      message:
        historyItem?.message ||
        (isCurrent
          ? getEmployerUpdateMessage(application)
          : statusMessagesFallback[status]),
    };
  });
};

const statusMessagesFallback = {
  Applied: "Your application was submitted.",
  "In Review": "Waiting for the employer to review your profile.",
  Interview: "Interview details will appear here if selected.",
  Accepted: "Final hiring decision will appear here.",
  Rejected: "The employer shared a rejection update.",
};

const ProfileOverview = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [activityLoading, setActivityLoading] = useState(true);
  const selectedApplicationId = new URLSearchParams(location.search).get(
    "application",
  );

  const resumeUrl = user?.resume || user?.resumeUrl;
  const profilePhoto = user?.profilePhoto || user?.avatar;
  const role = formatRole(user?.role);
  const completedFields = [
    user?.name,
    user?.email,
    user?.location,
    profilePhoto,
    resumeUrl,
    user?.bio,
  ].filter(Boolean).length;
  const profileScore = Math.round((completedFields / 6) * 100);

  useEffect(() => {
    const fetchActivity = async () => {
      if (user?.role !== "jobseeker") {
        setActivityLoading(false);
        return;
      }

      try {
        setActivityLoading(true);
        const [applicationsRes, savedRes] = await Promise.all([
          axiosInstance.get(API_PATHS.APPLICATIONS.GET_MY_APPLICATIONS),
          axiosInstance.get(API_PATHS.SAVED_JOBS.GET_ALL),
        ]);

        setApplications(applicationsRes.data?.applications || []);
        setSavedJobs(savedRes.data?.savedJobs || []);
      } catch (error) {
        toast.error(getErrorMessage(error, "Failed to load job activity"));
      } finally {
        setActivityLoading(false);
      }
    };

    fetchActivity();
  }, [user?.role]);

  useEffect(() => {
    const markProfileNotificationRead = async () => {
      if (!selectedApplicationId) return;

      const matchedApplication = applications.find(
        (application) => application._id === selectedApplicationId,
      );

      if (!matchedApplication?.applicantUnread) return;

      try {
        const res = await axiosInstance.patch(
          API_PATHS.APPLICATIONS.MARK_JOBSEEKER_NOTIFICATION_READ(
            selectedApplicationId,
          ),
        );
        const updated = res.data?.notification;

        if (updated) {
          setApplications((prev) =>
            prev.map((application) =>
              application._id === updated._id ? updated : application,
            ),
          );
        }
      } catch (error) {
        toast.error(getErrorMessage(error, "Failed to update notification"));
      }
    };

    markProfileNotificationRead();
  }, [applications, selectedApplicationId]);

  const activityStats = useMemo(() => {
    const statusCounts = applications.reduce((acc, application) => {
      acc[application.status] = (acc[application.status] || 0) + 1;
      return acc;
    }, {});

    return {
      applied: applications.length,
      saved: savedJobs.length,
      interviews: statusCounts.Interview || 0,
      rejected: statusCounts.Rejected || 0,
    };
  }, [applications, savedJobs]);

  const appliedJobIds = useMemo(() => {
    return new Set(
      applications
        .map((application) => application.job?._id || application.job)
        .filter(Boolean),
    );
  }, [applications]);

  const recentApplications = applications.slice(0, 3);
  const recentSavedJobs = savedJobs.slice(0, 3);
  const selectedApplication =
    applications.find((application) => application._id === selectedApplicationId) ||
    applications.find((application) => application.status !== "Applied") ||
    applications[0];
  const selectedApplicationTimeline = buildTimeline(selectedApplication);

  const details = [
    { icon: User, label: "Full name", value: user?.name || "Not provided" },
    { icon: Mail, label: "Email address", value: user?.email || "Not provided" },
    {
      icon: MapPin,
      label: "Location",
      value: user?.location || "Add your city or preferred work location",
    },
    { icon: Briefcase, label: "Account type", value: role },
  ];

  const actions = [
    {
      label: "Browse jobs",
      description: "Search open roles that match your profile.",
      icon: Search,
      onClick: () => navigate("/find-jobs"),
      primary: true,
    },
    {
      label: "Saved jobs",
      description: "Review roles you bookmarked earlier.",
      icon: Bookmark,
      onClick: () => navigate("/saved-jobs"),
    },
    {
      label: "Edit profile",
      description: "Update your details, photo, and resume.",
      icon: Edit3,
      onClick: () => navigate("/edit-profile"),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <Header />

      <main className="border-t border-slate-200/70 bg-[linear-gradient(180deg,#f8fbff_0%,#eef4ff_44%,#f8fafc_100%)] dark:border-white/10 dark:bg-[linear-gradient(180deg,#020617_0%,#0f172a_48%,#111827_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                <ShieldCheck className="h-4 w-4" />
                Candidate profile
              </p>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {user?.name ? `${user.name}'s profile` : "My profile"}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                Keep your contact details, resume, and job search shortcuts in
                one focused place.
              </p>
            </div>

            <button
              onClick={() => navigate("/edit-profile")}
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              <Edit3 className="h-4 w-4" />
              Edit profile
            </button>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <motion.aside
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-5"
            >
              <section className="rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20">
                <div className="flex items-center gap-4">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/30 bg-slate-100 dark:bg-slate-900">
                    {profilePhoto ? (
                      <img
                        src={profilePhoto}
                        alt={user?.name || "User profile"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <User className="h-10 w-10 text-slate-500 dark:text-slate-400" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate text-2xl font-bold">
                      {user?.name || "No name added"}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-300">
                      {role}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                      <MapPin className="h-4 w-4" />
                      <span className="truncate">
                        {user?.location || "Location not added"}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200/70 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/50">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      Profile strength
                    </span>
                    <span className="text-sm font-bold text-cyan-600 dark:text-cyan-300">
                      {profileScore}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-cyan-400"
                      style={{ width: `${profileScore}%` }}
                    />
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    Add a photo, location, resume, and short bio to make the
                    profile more complete.
                  </p>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200/70 bg-white/85 p-5 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Next steps
                </h3>
                <div className="space-y-3">
                  {actions.map((action) => {
                    const Icon = action.icon;

                    return (
                      <button
                        key={action.label}
                        onClick={action.onClick}
                        className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition hover:-translate-y-0.5 ${
                          action.primary
                            ? "border-cyan-400/30 bg-cyan-400/10 text-slate-900 dark:text-white"
                            : "border-slate-200/70 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
                        }`}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-cyan-500 shadow-sm dark:bg-slate-950/60 dark:text-cyan-300 dark:shadow-none">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold">
                            {action.label}
                          </span>
                          <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">
                            {action.description}
                          </span>
                        </span>
                        <ArrowRight className="h-4 w-4 text-slate-400 dark:text-slate-400" />
                      </button>
                    );
                  })}
                </div>
              </section>
            </motion.aside>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <section className="rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold">
                      Personal information
                    </h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Details employers use to identify and contact you.
                    </p>
                  </div>
                  <CheckCircle2 className="hidden h-6 w-6 text-emerald-300 sm:block" />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {details.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="rounded-xl border border-slate-200/70 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40"
                      >
                        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-cyan-600 dark:text-cyan-300">
                          <Icon className="h-4 w-4" />
                          {item.label}
                        </div>
                        <p className="break-words text-base text-slate-800 dark:text-slate-100">
                          {item.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20">
                <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Job activity</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Saved roles, submitted applications, and current status.
                    </p>
                  </div>
                  <button
                    onClick={() => navigate("/find-jobs")}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15"
                  >
                    Browse jobs
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {!activityLoading && selectedApplication && (
                  <div className="mb-5 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0">
                        <p className="inline-flex items-center gap-2 text-sm font-bold text-cyan-700 dark:text-cyan-200">
                          <MessageSquare className="h-4 w-4" />
                          Latest employer update
                        </p>
                        <h3 className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                          {selectedApplication.job?.title || "Job application"}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                          {selectedApplication.job?.company || "Employer"} -{" "}
                          {selectedApplication.job?.location || "Location not added"}
                        </p>
                      </div>

                      <span
                        className={`w-fit rounded-full border px-3 py-1.5 text-sm font-black ${
                          statusStyles[selectedApplication.status] ||
                          statusStyles.Applied
                        }`}
                      >
                        {selectedApplication.status}
                      </span>
                    </div>

                    <div className="mt-4 rounded-xl border border-cyan-400/15 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-950/35">
                      <p className="text-sm leading-7 text-slate-700 dark:text-slate-200">
                        {getEmployerUpdateMessage(selectedApplication)}
                      </p>
                      {selectedApplication.status === "Interview" && (
                        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-200">
                          <CalendarClock className="h-4 w-4" />
                          Interview time:{" "}
                          {formatDateTime(selectedApplication.interviewDate)}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 rounded-2xl border border-slate-200/70 bg-white/75 p-4 dark:border-white/10 dark:bg-slate-950/30">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                          <h4 className="font-black text-slate-900 dark:text-white">
                            Application status timeline
                          </h4>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            Track each step from submission to employer decision.
                          </p>
                        </div>
                        {selectedApplication.applicantUnread && (
                          <span className="rounded-full bg-emerald-400 px-2.5 py-1 text-xs font-black text-slate-950">
                            New
                          </span>
                        )}
                      </div>

                      <div className="space-y-3">
                        {selectedApplicationTimeline.map((step, index) => {
                          const Icon =
                            statusIcons[step.status] ||
                            (step.isComplete ? CheckCircle2 : Circle);
                          const isLast =
                            index === selectedApplicationTimeline.length - 1;

                          return (
                            <div key={step.status} className="relative flex gap-3">
                              {!isLast && (
                                <span
                                  className={`absolute left-4 top-9 h-[calc(100%-1rem)] w-px ${
                                    step.isComplete
                                      ? "bg-cyan-400/60"
                                      : "bg-slate-200 dark:bg-white/10"
                                  }`}
                                />
                              )}
                              <span
                                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                                  step.isComplete
                                    ? "border-cyan-400/40 bg-cyan-400 text-slate-950"
                                    : "border-slate-200 bg-white text-slate-400 dark:border-white/10 dark:bg-slate-900 dark:text-slate-500"
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <div className="min-w-0 flex-1 pb-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="font-bold text-slate-900 dark:text-white">
                                    {step.status}
                                  </p>
                                  {step.isCurrent && (
                                    <span
                                      className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${
                                        statusStyles[step.status] ||
                                        statusStyles.Applied
                                      }`}
                                    >
                                      Current
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                  {step.message}
                                </p>
                                <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                                  {step.changedAt
                                    ? formatDateTime(step.changedAt)
                                    : "Pending"}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        onClick={() => {
                          const jobId =
                            selectedApplication.job?._id ||
                            selectedApplication.job;
                          if (jobId) navigate(`/job/${jobId}`);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-black text-slate-950 transition hover:bg-cyan-300"
                      >
                        View job
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => navigate("/saved-jobs")}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                      >
                        Saved jobs
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    ["Applied", activityStats.applied],
                    ["Saved", activityStats.saved],
                    ["Interview", activityStats.interviews],
                    ["Rejected", activityStats.rejected],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-slate-200/70 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40"
                    >
                      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
                      <p className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                {activityLoading ? (
                  <div className="mt-5 flex min-h-[180px] items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50 text-slate-600 dark:border-white/10 dark:bg-slate-950/30 dark:text-slate-300">
                    <Clock3 className="mr-3 h-5 w-5 animate-spin" />
                    Loading your activity...
                  </div>
                ) : (
                  <div className="mt-6 grid gap-6 xl:grid-cols-2">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <h3 className="font-bold">Applied jobs</h3>
                        <span className="text-xs text-slate-500 dark:text-slate-500">
                          {applications.length} total
                        </span>
                      </div>

                      <div className="space-y-3">
                        {recentApplications.length > 0 ? (
                          recentApplications.map((application) => {
                            const job = application.job || {};

                            return (
                              <button
                                key={application._id}
                                onClick={() => {
                                  navigate(`/profile?application=${application._id}`);
                                }}
                                className="flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200/70 bg-slate-50 p-4 text-left transition hover:bg-white dark:border-white/10 dark:bg-slate-950/40 dark:hover:bg-white/10"
                              >
                                <div className="min-w-0">
                                  <p className="truncate font-semibold text-slate-900 dark:text-white">
                                    {job.title || "Job role"}
                                  </p>
                                  <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
                                    {job.company || "Company"} -{" "}
                                    {job.location || "Location"}
                                  </p>
                                </div>
                                <span
                                  className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${
                                    statusStyles[application.status] ||
                                    statusStyles.Applied
                                  }`}
                                >
                                  {application.status}
                                </span>
                              </button>
                            );
                          })
                        ) : (
                          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500 dark:border-white/10 dark:bg-slate-950/25 dark:text-slate-400">
                            You have not applied to any jobs yet.
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <h3 className="font-bold">Saved jobs</h3>
                        <button
                          onClick={() => navigate("/saved-jobs")}
                          className="text-xs font-semibold text-cyan-600 hover:text-cyan-500 dark:text-cyan-300 dark:hover:text-cyan-200"
                        >
                          View all
                        </button>
                      </div>

                      <div className="space-y-3">
                        {recentSavedJobs.length > 0 ? (
                          recentSavedJobs.map((job) => {
                            const jobImage = getJobImage(job);
                            const isApplied = appliedJobIds.has(job._id);

                            return (
                              <button
                                key={job._id}
                                onClick={() => {
                                  if (job._id) navigate(`/job/${job._id}`);
                                }}
                                className="flex w-full items-center gap-4 rounded-xl border border-slate-200/70 bg-slate-50 p-3 text-left transition hover:bg-white dark:border-white/10 dark:bg-slate-950/40 dark:hover:bg-white/10"
                              >
                                <img
                                  src={jobImage}
                                  alt={`${job.title || "Job"} workspace`}
                                  className="h-14 w-14 rounded-xl object-cover"
                                  loading="lazy"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate font-semibold text-slate-900 dark:text-white">
                                    {job.title || "Job role"}
                                  </p>
                                  <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
                                    {job.company || "Company"}
                                  </p>
                                </div>
                                {isApplied ? (
                                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-200">
                                    <BadgeCheck className="h-3.5 w-3.5" />
                                    Applied
                                  </span>
                                ) : (
                                  <span className="shrink-0 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 text-xs font-bold text-cyan-200">
                                    Saved
                                  </span>
                                )}
                              </button>
                            );
                          })
                        ) : (
                          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500 dark:border-white/10 dark:bg-slate-950/25 dark:text-slate-400">
                            You have not saved any jobs yet.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              <section className="grid gap-6 xl:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-600 dark:text-cyan-300">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-xl font-bold">Bio</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        A short introduction for employers.
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {user?.bio ||
                      "No bio added yet. Share your skills, experience, and the roles you are looking for."}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                        <FileText className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="text-xl font-bold">Resume</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {resumeUrl ? "Ready for applications" : "Not uploaded"}
                        </p>
                      </div>
                    </div>
                    {resumeUrl && (
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-cyan-600 transition hover:bg-slate-50 dark:border-white/10 dark:text-cyan-300 dark:hover:bg-white/10"
                      >
                        <Download className="h-4 w-4" />
                        View
                      </a>
                    )}
                  </div>
                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {resumeUrl
                      ? "Your resume is uploaded. Keep it updated with your latest experience and projects."
                      : "Upload a PDF resume from edit profile so employers can review your experience faster."}
                  </p>
                </div>
              </section>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfileOverview;

