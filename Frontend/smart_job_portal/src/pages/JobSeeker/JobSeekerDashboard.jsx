import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Search,
  MapPin,
  Building2,
  Briefcase,
  Bookmark,
  CalendarClock,
  Clock3,
  Loader2,
  Filter,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { useAuth } from "../../context/AuthContext";
import { getJobImage } from "../../utils/jobImages";
import { getErrorMessage } from "../../utils/helper";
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
  return `Posted ${Math.floor(diffDays / 7)} week${diffDays >= 14 ? "s" : ""} ago`;
};

const JobSeekerDashboard = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [applicationStatuses, setApplicationStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [apiFailed, setApiFailed] = useState(false);

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    jobType: "",
  });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);

        const res = await axiosInstance.get(API_PATHS.JOBS.GET_ALL);

        const jobsData = Array.isArray(res.data)
          ? res.data
          : res.data.jobs || [];

        setJobs(jobsData);
        setApiFailed(false);
      } catch (error) {
        setJobs([]);
        setApiFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  useEffect(() => {
    const fetchJobseekerActivity = async () => {
      if (!isAuthenticated || user?.role !== "jobseeker") {
        setSavedJobs([]);
        setApplicationStatuses({});
        return;
      }

      try {
        const [savedRes, applicationsRes] = await Promise.all([
          axiosInstance.get(API_PATHS.SAVED_JOBS.GET_ALL),
          axiosInstance.get(API_PATHS.APPLICATIONS.GET_MY_APPLICATIONS),
        ]);

        setSavedJobs(savedRes.data?.savedJobIds || []);

        const statusMap = {};
        (applicationsRes.data?.applications || []).forEach((application) => {
          const jobId = application.job?._id || application.job;
          if (jobId) statusMap[jobId] = application.status;
        });
        setApplicationStatuses(statusMap);
      } catch (error) {
        toast.error(getErrorMessage(error, "Failed to load your job activity"));
      }
    };

    fetchJobseekerActivity();
  }, [isAuthenticated, user?.role]);

  const categories = useMemo(() => {
    const values = jobs.map((job) => job.category).filter(Boolean);
    return [...new Set(values)];
  }, [jobs]);

  const jobTypes = useMemo(() => {
    const values = jobs.map((job) => job.jobType).filter(Boolean);
    return [...new Set(values)];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchText = filters.search.toLowerCase();

      const matchesSearch =
        !searchText ||
        job.title?.toLowerCase().includes(searchText) ||
        job.company?.toLowerCase().includes(searchText) ||
        job.location?.toLowerCase().includes(searchText) ||
        job.category?.toLowerCase().includes(searchText) ||
        job.skills?.some((skill) => skill.toLowerCase().includes(searchText));

      const matchesCategory =
        !filters.category || job.category === filters.category;

      const matchesJobType =
        !filters.jobType || job.jobType === filters.jobType;

      return matchesSearch && matchesCategory && matchesJobType;
    });
  }, [jobs, filters]);

  const toggleSaveJob = async (jobId) => {
    if (!isAuthenticated) {
      toast.error("Please login as a jobseeker to save jobs");
      navigate("/login");
      return;
    }

    if (user?.role !== "jobseeker") return;

    const isSaved = savedJobs.includes(jobId);

    try {
      if (isSaved) {
        await axiosInstance.delete(API_PATHS.SAVED_JOBS.DELETE(jobId));
        setSavedJobs((prev) => prev.filter((id) => id !== jobId));
        toast.success("Removed from saved jobs");
      } else {
        await axiosInstance.post(API_PATHS.SAVED_JOBS.SAVE, { jobId });
        setSavedJobs((prev) => [...prev, jobId]);
        toast.success("Job saved to your profile");
      }
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to update saved job"));
    }
  };

  const handleApply = (job) => {
    navigate(`/job/${job._id}`);
  };

  const isEmployer = user?.role === "employer";
  const isJobseeker = user?.role === "jobseeker";

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <Header />

      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-16 left-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute top-24 right-10 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold">
              Find Jobs
            </h1>
            <p className="mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
              {isEmployer
                ? "Review live market listings and see how open roles appear to candidates."
                : isJobseeker
                  ? "Search jobs, explore opportunities, save positions you like, and start applying from one place."
                  : "Browse open roles publicly. Saving jobs and applying are protected actions available after login."}
            </p>
          </div>

          {apiFailed && (
            <div className="mb-6 rounded-2xl border border-yellow-300/60 bg-yellow-100/90 px-4 py-3 text-yellow-800 dark:border-yellow-400/20 dark:bg-yellow-500/10 dark:text-yellow-200">
              Could not connect to the jobs database. Please check the backend
              server and try again.
            </div>
          )}

          <div className="mb-8 grid gap-4 rounded-3xl border border-slate-200/70 bg-white/85 p-4 shadow-xl shadow-slate-200/40 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-none md:grid-cols-4">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-slate-600 dark:text-slate-300">
                Search jobs
              </label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Search by title, company, location..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-slate-900 outline-none focus:border-cyan-400/50 dark:border-white/10 dark:bg-slate-900/70 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-600 dark:text-slate-300">
                Category
              </label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400/50 dark:border-white/10 dark:bg-slate-900/70 dark:text-white"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                    className="text-black"
                  >
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-600 dark:text-slate-300">
                Job Type
              </label>
              <select
                name="jobType"
                value={filters.jobType}
                onChange={handleFilterChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400/50 dark:border-white/10 dark:bg-slate-900/70 dark:text-white"
              >
                <option value="">All Types</option>
                {jobTypes.map((type) => (
                  <option key={type} value={type} className="text-black">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-6 flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Filter className="h-4 w-4" />
            <span>{filteredJobs.length} jobs found</span>
          </div>

          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                <Loader2 className="h-6 w-6 animate-spin" />
                Loading jobs...
              </div>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="rounded-3xl border border-slate-200/70 bg-white/85 p-10 text-center shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
              <h3 className="text-2xl font-semibold">No jobs found</h3>
              <p className="mt-3 text-slate-500 dark:text-slate-400">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredJobs.map((job) => {
                const isSaved = savedJobs.includes(job._id);
                const applicationStatus = applicationStatuses[job._id];
                const skills = Array.isArray(job.skills) ? job.skills : [];
                const requirements = Array.isArray(job.requirements)
                  ? job.requirements
                  : [];
                const jobImage = getJobImage(job);

                return (
                  <article
                    key={job._id}
                    className="group flex min-h-[560px] flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 shadow-xl shadow-slate-200/50 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-slate-200/60 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/10 dark:hover:shadow-black/20"
                  >
                    <div className="relative min-h-[230px] border-b border-slate-200/70 p-6 dark:border-white/10">
                      <img
                        src={jobImage}
                        alt={`${job.category || job.title || "Job"} workspace`}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/88 via-slate-900/55 to-slate-950/10 dark:from-slate-950/95 dark:via-slate-950/70 dark:to-slate-950/20" />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 to-transparent dark:from-slate-950/95" />

                      <div className="relative">
                        <div className="mb-5 flex items-start justify-between gap-4">
                          <div className="flex min-w-0 gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/80 text-lg font-black text-cyan-700 shadow-lg shadow-slate-950/10 dark:border-white/10 dark:bg-slate-950/50 dark:text-cyan-200 dark:shadow-none">
                              {(job.company || "JP").slice(0, 2).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                                  <BadgeCheck className="h-3.5 w-3.5" />
                                  Live
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/80 px-2.5 py-1 text-xs text-slate-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                                  <Clock3 className="h-3.5 w-3.5" />
                                  {formatPostedDate(job.createdAt)}
                                </span>
                                {applicationStatus && (
                                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                                    Applied: {applicationStatus}
                                  </span>
                                )}
                              </div>

                              <h2 className="line-clamp-2 text-2xl font-black leading-tight text-white">
                                {job.title || "Untitled role"}
                              </h2>

                              <div className="mt-2 flex items-center gap-2 text-sm text-slate-100 dark:text-slate-300">
                                <Building2 className="h-4 w-4 text-cyan-200 dark:text-cyan-300" />
                                <span className="truncate">
                                  {job.company || "Company Name"}
                                </span>
                              </div>
                            </div>
                          </div>

                          {isJobseeker && (
                            <button
                              onClick={() => toggleSaveJob(job._id)}
                              className={`rounded-2xl p-3 transition ${
                                isSaved
                                  ? "bg-cyan-500/20 text-cyan-300"
                                  : "bg-white/80 text-slate-700 shadow-sm hover:bg-white dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15"
                              }`}
                              aria-label={isSaved ? "Remove saved job" : "Save job"}
                            >
                              <Bookmark
                                className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`}
                              />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                        <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/40">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-cyan-300" />
                            <span className="truncate">
                              {job.location || "Location not specified"}
                            </span>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/40">
                          <div className="flex items-center gap-2">
                            <Briefcase className="h-4 w-4 text-fuchsia-300" />
                            <span>{job.jobType || "Not specified"}</span>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/40">
                          <div className="flex items-center gap-2">
                            <Wallet className="h-4 w-4 text-emerald-300" />
                            <span className="truncate">
                              {formatSalary(job.salary)}
                            </span>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/40">
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-blue-300" />
                            <span>{job.experienceLevel || "Any Level"}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {job.category && (
                          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                            {job.category}
                          </span>
                        )}
                        {job.openings ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                            <Users className="h-3.5 w-3.5" />
                            {job.openings} opening{Number(job.openings) > 1 ? "s" : ""}
                          </span>
                        ) : null}
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                          <CalendarClock className="h-3.5 w-3.5" />
                          {formatDate(job.applicationDeadline)}
                        </span>
                      </div>

                      <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                        {job.description || "No description available."}
                      </p>

                      {skills.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {skills.slice(0, 5).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:bg-white/10 dark:text-slate-200"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      {requirements.length > 0 && (
                        <div className="mt-4 rounded-2xl border border-slate-200/70 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/30">
                          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-500">
                            Top requirement
                          </p>
                          <p className="line-clamp-2 text-sm text-slate-700 dark:text-slate-300">
                            {requirements[0]}
                          </p>
                        </div>
                      )}

                      <div className="mt-auto flex gap-3 pt-6">
                        <button
                          onClick={() => handleApply(job)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-4 py-3 font-semibold text-white transition hover:opacity-95"
                        >
                          {isEmployer
                            ? "View Details"
                            : isJobseeker
                              ? "View & Apply"
                              : "View Details"}
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        {isJobseeker && (
                          <button
                            onClick={() => toggleSaveJob(job._id)}
                            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                          >
                            {isSaved ? "Saved" : "Save"}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobSeekerDashboard;
