import React, { useEffect, useMemo, useState } from "react";
import {
  Briefcase,
  Building2,
  Mail,
  UserCircle2,
  MapPin,
  Loader2,
  PlusCircle,
  Eye,
  PencilLine,
  Wallet,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  Clock3,
  ArrowRight,
  Globe2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { getErrorMessage } from "../../utils/helper";
import { formatSalary } from "../../utils/formatSalary";

const cardClass =
  "rounded-[30px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl";

const EmployerDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyJobs = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(API_PATHS.JOBS.GET_MY_JOBS);
      setJobs(res?.data?.jobs || []);
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to load dashboard data"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const stats = useMemo(() => {
    return {
      totalJobs: jobs.length,
      remoteJobs: jobs.filter((job) => job.jobType === "Remote").length,
      fullTimeJobs: jobs.filter((job) => job.jobType === "Full-Time").length,
      contractJobs: jobs.filter((job) => job.jobType === "Contract").length,
    };
  }, [jobs]);

  const profileCompletion = useMemo(() => {
    const fields = [
      user?.name,
      user?.email,
      user?.companyName,
      user?.location,
      user?.avatar,
    ];
    const completed = fields.filter(Boolean).length;
    return Math.max(20, Math.round((completed / fields.length) * 100));
  }, [user]);

  const getInitials = (name = "Employer") => {
    return name
      .split(" ")
      .map((word) => word[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const formatPostedDate = (dateValue) => {
    if (!dateValue) return "Recently posted";

    const date = new Date(dateValue);
    const now = new Date();
    const diffTime = now - date;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return "Posted today";
    if (diffDays === 1) return "Posted 1 day ago";
    if (diffDays < 30) return `Posted ${diffDays} days ago`;

    return `Posted on ${date.toLocaleDateString()}`;
  };

  const topCategory = useMemo(() => {
    if (!jobs.length) return "Not available";

    const counts = {};
    jobs.forEach((job) => {
      const category = job?.category || "Other";
      counts[category] = (counts[category] || 0) + 1;
    });

    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  }, [jobs]);

  const activityFeed = useMemo(() => {
    const activity = [];

    if (jobs[0]) {
      activity.push({
        title: `${jobs[0].title} is live`,
        desc: "Your latest job post is now visible on the platform.",
        color: "cyan",
      });
    }

    if (jobs.length > 1) {
      activity.push({
        title: `${jobs.length} jobs published`,
        desc: "You are actively building your employer presence.",
        color: "fuchsia",
      });
    }

    activity.push({
      title: "Profile completion matters",
      desc: "Complete your profile to increase trust with candidates.",
      color: "emerald",
    });

    return activity.slice(0, 3);
  }, [jobs]);

  const estimateViews = (index) => 120 + index * 34;
  const estimateApplicants = (index) => 8 + index * 3;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute top-1/3 -right-16 h-96 w-96 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:42px_42px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className={`${cardClass} relative mb-8 overflow-hidden p-8`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-fuchsia-500/10" />
            <div className="absolute -top-10 right-0 h-36 w-36 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="absolute bottom-0 left-12 h-28 w-28 rounded-full bg-fuchsia-500/20 blur-3xl" />

            <div className="relative flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                  <Sparkles className="h-4 w-4" />
                  Employer Command Center
                </div>

                <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                  Welcome back, {user?.name || "Employer"}
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  Track your listings, improve your employer profile, and manage
                  your hiring presence from one premium dashboard.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                    {stats.totalJobs} jobs published
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                    Top category: {topCategory}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                    Profile {profileCompletion}% complete
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/post-job"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3.5 font-semibold text-white transition-all hover:scale-[1.01]"
                >
                  <PlusCircle className="h-5 w-5" />
                  Post New Job
                </Link>

                <Link
                  to="/manage-jobs"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3.5 font-semibold text-white transition-all hover:bg-white/10"
                >
                  <Eye className="h-5 w-5" />
                  Manage Jobs
                </Link>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="space-y-6"
            >
              <div className={`${cardClass} overflow-hidden p-6`}>
                <div className="flex flex-col items-center text-center">
                  <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-cyan-500/15 shadow-lg">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user?.name || "Profile"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-cyan-200">
                        {getInitials(user?.name)}
                      </div>
                    )}
                  </div>

                  <h2 className="mt-5 text-2xl font-bold">
                    {user?.name || "Employer"}
                  </h2>

                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {user?.role || "employer"}
                  </div>
                </div>

                <div className="mt-6 space-y-4 text-sm text-slate-300">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-cyan-300" />
                    <span>{user?.email || "No email available"}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Building2 className="h-4 w-4 text-cyan-300" />
                    <span>{user?.companyName || "Company not added yet"}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-cyan-300" />
                    <span>{user?.location || "Location not added yet"}</span>
                  </div>
                </div>

                <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/40 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">
                        Profile Completion
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Complete your profile to build trust.
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-cyan-300">
                      {profileCompletion}%
                    </span>
                  </div>

                  <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 transition-all duration-500"
                      style={{ width: `${profileCompletion}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  <Link
                    to="/post-job"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-4 py-3.5 font-semibold text-white transition-all hover:scale-[1.01]"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Post Job
                  </Link>

                  <Link
                    to="/manage-jobs"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 font-semibold text-white transition-all hover:bg-white/10"
                  >
                    <Eye className="h-4 w-4" />
                    View All Jobs
                  </Link>

                  <Link
                    to="/edit-employer-profile"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 font-semibold text-white transition-all hover:bg-white/10"
                  >
                    <PencilLine className="h-4 w-4" />
                    Update Profile
                  </Link>
                </div>
              </div>

              <div className={`${cardClass} p-6`}>
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-cyan-300" />
                  <h3 className="text-lg font-semibold text-white">
                    Recent Activity
                  </h3>
                </div>

                <div className="space-y-4">
                  {activityFeed.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-3xl border border-white/10 bg-slate-900/40 p-4"
                    >
                      <p className="text-sm font-medium text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-6 text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="space-y-6"
            >
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div
                  className={`${cardClass} p-5 transition-all hover:-translate-y-1`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">Posted Jobs</p>
                      <h3 className="mt-2 text-3xl font-bold">
                        {stats.totalJobs}
                      </h3>
                      <p className="mt-2 text-xs text-slate-500">
                        Total listings created
                      </p>
                    </div>
                    <div className="rounded-2xl bg-cyan-500/10 p-3">
                      <Briefcase className="h-5 w-5 text-cyan-300" />
                    </div>
                  </div>
                </div>

                <div
                  className={`${cardClass} p-5 transition-all hover:-translate-y-1`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">Remote Jobs</p>
                      <h3 className="mt-2 text-3xl font-bold">
                        {stats.remoteJobs}
                      </h3>
                      <p className="mt-2 text-xs text-slate-500">
                        Flexible work listings
                      </p>
                    </div>
                    <div className="rounded-2xl bg-fuchsia-500/10 p-3">
                      <Globe2 className="h-5 w-5 text-fuchsia-300" />
                    </div>
                  </div>
                </div>

                <div
                  className={`${cardClass} p-5 transition-all hover:-translate-y-1`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">Full-Time Jobs</p>
                      <h3 className="mt-2 text-3xl font-bold">
                        {stats.fullTimeJobs}
                      </h3>
                      <p className="mt-2 text-xs text-slate-500">
                        Core hiring positions
                      </p>
                    </div>
                    <div className="rounded-2xl bg-emerald-500/10 p-3">
                      <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                    </div>
                  </div>
                </div>

                <div
                  className={`${cardClass} p-5 transition-all hover:-translate-y-1`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">Contracts</p>
                      <h3 className="mt-2 text-3xl font-bold">
                        {stats.contractJobs}
                      </h3>
                      <p className="mt-2 text-xs text-slate-500">
                        Project-based roles
                      </p>
                    </div>
                    <div className="rounded-2xl bg-amber-500/10 p-3">
                      <Clock3 className="h-5 w-5 text-amber-300" />
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${cardClass} p-6`}>
                <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Recent Posted Jobs</h2>
                    <p className="mt-1 text-sm text-slate-400">
                      A polished overview of your latest listings.
                    </p>
                  </div>

                  <Link
                    to="/manage-jobs"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-white/10"
                  >
                    Manage Jobs
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {loading ? (
                  <div className="flex min-h-[250px] items-center justify-center">
                    <div className="flex items-center gap-3 text-slate-300">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Loading jobs...
                    </div>
                  </div>
                ) : jobs.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-white/10 bg-slate-900/30 p-10 text-center">
                    <Briefcase className="mx-auto h-10 w-10 text-slate-500" />
                    <h3 className="mt-4 text-xl font-semibold">
                      No jobs posted yet
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">
                      Start building your employer presence by publishing your
                      first listing.
                    </p>

                    <Link
                      to="/post-job"
                      className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-5 py-3 font-semibold text-white"
                    >
                      <PlusCircle className="h-4 w-4" />
                      Post Job
                    </Link>
                  </div>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2">
                    {jobs.slice(0, 4).map((job, index) => (
                      <div
                        key={job._id}
                        className="group rounded-[28px] border border-white/10 bg-slate-900/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900/60"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="mb-3 inline-flex rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                              Active
                            </div>

                            <h3 className="text-xl font-bold text-white">
                              {job.title}
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                              {formatPostedDate(job.createdAt)}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 space-y-3 text-sm text-slate-300">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-cyan-300" />
                            <span>{job.company}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-fuchsia-300" />
                            <span>{job.location}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Briefcase className="h-4 w-4 text-emerald-300" />
                            <span>{job.jobType}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Wallet className="h-4 w-4 text-amber-300" />
                            <span>{formatSalary(job.salary)}</span>
                          </div>
                        </div>

                        <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-400">
                          {job.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                            {job.category}
                          </span>
                          <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-300">
                            {job.jobType}
                          </span>
                        </div>

                        <div className="mt-5 grid grid-cols-3 gap-3">
                          <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                            <p className="text-xs text-slate-500">Views</p>
                            <p className="mt-1 text-sm font-semibold text-white">
                              {estimateViews(index)}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                            <p className="text-xs text-slate-500">Applicants</p>
                            <p className="mt-1 text-sm font-semibold text-white">
                              {estimateApplicants(index)}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                            <p className="text-xs text-slate-500">Status</p>
                            <p className="mt-1 text-sm font-semibold text-emerald-300">
                              Live
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex gap-3">
                          <Link
                            to="/manage-jobs"
                            className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-center text-sm font-medium text-white transition-all hover:bg-white/10"
                          >
                            Manage
                          </Link>

                          <Link
                            to="/post-job"
                            className="flex-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-4 py-2.5 text-center text-sm font-semibold text-white"
                          >
                            Post More
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className={`${cardClass} p-6`}>
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Employer Insights</h2>
                    <p className="mt-2 text-sm text-slate-400">
                      Lightweight performance indicators for your current
                      dashboard.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                    Real-world styled preview
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
                    <p className="text-sm text-slate-400">Top Category</p>
                    <h3 className="mt-2 text-xl font-bold text-white">
                      {topCategory}
                    </h3>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
                    <p className="text-sm text-slate-400">Profile Strength</p>
                    <h3 className="mt-2 text-xl font-bold text-white">
                      {profileCompletion >= 80 ? "Strong" : "Needs Improvement"}
                    </h3>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
                    <p className="text-sm text-slate-400">Hiring Readiness</p>
                    <h3 className="mt-2 text-xl font-bold text-white">
                      {jobs.length > 0 ? "Active" : "Start Posting"}
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
