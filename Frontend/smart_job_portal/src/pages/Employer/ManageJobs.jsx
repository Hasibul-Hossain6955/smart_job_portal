import React, { useEffect, useState } from "react";
import {
  Loader2,
  Trash2,
  Briefcase,
  MapPin,
  Building2,
  Wallet,
} from "lucide-react";
import toast from "react-hot-toast";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { getErrorMessage } from "../../utils/helper";
import { formatSalary } from "../../utils/formatSalary";

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyJobs = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(API_PATHS.JOBS.GET_MY_JOBS);
      setJobs(res?.data?.jobs || []);
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to load jobs"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const handleDelete = async (jobId) => {
    try {
      await axiosInstance.delete(API_PATHS.JOBS.DELETE(jobId));
      setJobs((prev) => prev.filter((job) => job._id !== jobId));
      toast.success("Job deleted successfully");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to delete job"));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Manage Jobs</h1>
          <p className="mt-2 text-slate-400">
            View and manage your posted jobs.
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="flex items-center gap-3 text-slate-300">
              <Loader2 className="h-6 w-6 animate-spin" />
              Loading jobs...
            </div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <h2 className="text-2xl font-semibold">No jobs posted yet</h2>
            <p className="mt-3 text-slate-400">
              Post your first job to see it here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">{job.title}</h2>

                    <div className="mt-3 space-y-2 text-sm text-slate-300">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4" />
                        <span>{job.company}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4" />
                        <span>{job.jobType}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Wallet className="h-4 w-4" />
                        <span>{formatSalary(job.salary)}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(job._id)}
                    className="rounded-2xl bg-red-500/10 p-3 text-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-4 line-clamp-4 text-sm leading-7 text-slate-400">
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
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageJobs;
