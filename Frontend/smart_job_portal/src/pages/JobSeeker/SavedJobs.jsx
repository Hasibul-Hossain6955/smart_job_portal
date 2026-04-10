import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Briefcase,
  Building2,
  Loader2,
  MapPin,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { getErrorMessage } from "../../utils/helper";
import { getJobImage } from "../../utils/jobImages";

const SavedJobs = () => {
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState([]);
  const [applicationStatuses, setApplicationStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [apiFailed, setApiFailed] = useState(false);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        setLoading(true);
        const [savedRes, applicationsRes] = await Promise.all([
          axiosInstance.get(API_PATHS.SAVED_JOBS.GET_ALL),
          axiosInstance.get(API_PATHS.APPLICATIONS.GET_MY_APPLICATIONS),
        ]);

        setSavedJobs(savedRes.data?.savedJobs || []);

        const statusMap = {};
        (applicationsRes.data?.applications || []).forEach((application) => {
          const jobId = application.job?._id || application.job;
          if (jobId) statusMap[jobId] = application.status;
        });
        setApplicationStatuses(statusMap);
        setApiFailed(false);
      } catch (error) {
        setSavedJobs([]);
        setApiFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedJobs();
  }, []);

  const handleRemove = async (jobId) => {
    try {
      await axiosInstance.delete(API_PATHS.SAVED_JOBS.DELETE(jobId));
      setSavedJobs((prev) => prev.filter((job) => job._id !== jobId));
      toast.success("Removed from saved jobs");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to remove saved job"));
    }
  };

  const handleApply = async (jobId) => {
    try {
      const res = await axiosInstance.post(API_PATHS.APPLICATIONS.CREATE, {
        jobId,
      });

      setApplicationStatuses((prev) => ({
        ...prev,
        [jobId]: res.data?.application?.status || "Applied",
      }));
      toast.success("Application submitted successfully");
    } catch (error) {
      if (error?.response?.status === 409) {
        setApplicationStatuses((prev) => ({
          ...prev,
          [jobId]: "Applied",
        }));
        toast("You already applied for this job");
        return;
      }

      toast.error(getErrorMessage(error, "Failed to apply for this job"));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <Header />

      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-16 left-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute top-24 right-10 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Saved Jobs</h1>
            <p className="mt-3 text-slate-500 dark:text-slate-400">
              Review bookmarked jobs and see which ones you already applied to.
            </p>
          </div>

          {apiFailed && (
            <div className="mb-6 rounded-2xl border border-yellow-400/20 bg-yellow-500/10 px-4 py-3 text-yellow-200">
              Could not load your saved jobs. Please check the backend server
              and try again.
            </div>
          )}

          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                <Loader2 className="h-6 w-6 animate-spin" />
                Loading saved jobs...
              </div>
            </div>
          ) : savedJobs.length === 0 ? (
            <div className="rounded-3xl border border-slate-200/70 bg-white/85 p-10 text-center shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
              <Bookmark className="mx-auto h-12 w-12 text-slate-400" />
              <h2 className="mt-4 text-2xl font-semibold">No saved jobs yet</h2>
              <p className="mt-3 text-slate-500 dark:text-slate-400">
                Save jobs from Find Jobs and they will appear here.
              </p>
              <button
                onClick={() => navigate("/find-jobs")}
                className="mt-6 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3 font-semibold"
              >
                Explore Jobs
              </button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {savedJobs.map((job) => {
                const jobImage = getJobImage(job);
                const applicationStatus = applicationStatuses[job._id];

                return (
                  <article
                    key={job._id}
                    className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/85 shadow-xl shadow-slate-200/40 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40 dark:border-white/10 dark:bg-white/5 dark:shadow-none"
                  >
                    <div className="relative h-44 p-5">
                      <img
                        src={jobImage}
                        alt={`${job.category || job.title || "Job"} workspace`}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-950/65 to-slate-950/10" />
                      <div className="relative flex items-start justify-between gap-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                          <Bookmark className="h-3.5 w-3.5 fill-current" />
                          Saved
                        </span>
                        {applicationStatus && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                            <BadgeCheck className="h-3.5 w-3.5" />
                            {applicationStatus}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="mb-4 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h2 className="line-clamp-2 text-xl font-bold">
                            {job.title || "Untitled role"}
                          </h2>
                          <div className="mt-2 flex items-center gap-2 text-slate-600 dark:text-slate-300">
                            <Building2 className="h-4 w-4" />
                            <span className="truncate">
                              {job.company || "Company Name"}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleRemove(job._id)}
                          className="rounded-2xl bg-red-500/10 p-3 text-red-300 transition hover:bg-red-500/20"
                          aria-label="Remove saved job"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-cyan-300" />
                          <span>{job.location || "Location not specified"}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-fuchsia-300" />
                          <span>{job.jobType || "Not specified"}</span>
                        </div>
                      </div>

                      <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                        {job.description || "No description available."}
                      </p>

                      <div className="mt-6 flex gap-3">
                        <button
                          onClick={() => navigate(`/job/${job._id}`)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                        >
                          View Details
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        {applicationStatus ? (
                          <span className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-200">
                            Applied
                          </span>
                        ) : (
                          <button
                            onClick={() => handleApply(job._id)}
                            className="rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-4 py-3 text-sm font-bold text-white"
                          >
                            Apply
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

export default SavedJobs;
