import React, { useEffect, useMemo, useState } from "react";
import {
  Briefcase,
  Building2,
  Mail,
  UserCircle2,
  MapPin,
  Loader2,
  PlusCircle,
  Settings,
  Eye,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { getErrorMessage } from "../../utils/helper";

const EmployerProfilePage = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyJobs = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(API_PATHS.JOBS.GET_MY_JOBS);
      setJobs(res?.data?.jobs || []);
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to load employer jobs"));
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
    };
  }, [jobs]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-cyan-500/15">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user?.name || "Profile"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserCircle2 className="h-14 w-14 text-cyan-300" />
                )}
              </div>

              <h1 className="mt-4 text-2xl font-bold">
                {user?.name || "Employer"}
              </h1>

              <p className="mt-1 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-300">
                {user?.role || "employer"}
              </p>
            </div>

            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-cyan-300" />
                <span>{user?.email || "No email found"}</span>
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

            <div className="mt-6 grid gap-3">
              <Link
                to="/post-job"
                className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-4 py-3 font-semibold text-white"
              >
                <PlusCircle className="h-4 w-4" />
                Post Job
              </Link>

              <Link
                to="/manage-jobs"
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white"
              >
                <Eye className="h-4 w-4" />
                Manage Jobs
              </Link>

              <Link
                to="/edit-employer-profile"
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white"
              >
                <Settings className="h-4 w-4" />
                Edit Profile
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-2xl font-bold">Company Overview</h2>
              <p className="mt-2 text-sm text-slate-400">
                Public details shown in your employer profile.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-sm text-slate-400">Company Name</p>
                  <h3 className="mt-2 text-lg font-semibold">
                    {user?.companyName || "Not added yet"}
                  </h3>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-sm text-slate-400">Location</p>
                  <h3 className="mt-2 text-lg font-semibold">
                    {user?.location || "Not added yet"}
                  </h3>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-cyan-300" />
                  <p className="text-sm text-slate-400">Company Description</p>
                </div>
                <p className="mt-3 leading-7 text-slate-300">
                  {user?.companyDescription ||
                    user?.bio ||
                    "No company description added yet."}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Total Posted Jobs</p>
                <h2 className="mt-2 text-3xl font-bold">{stats.totalJobs}</h2>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Remote Jobs</p>
                <h2 className="mt-2 text-3xl font-bold">{stats.remoteJobs}</h2>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Full-Time Jobs</p>
                <h2 className="mt-2 text-3xl font-bold">
                  {stats.fullTimeJobs}
                </h2>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Recent Posted Jobs</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Jobs posted from your employer account.
                  </p>
                </div>

                <Link
                  to="/manage-jobs"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white"
                >
                  View All
                </Link>
              </div>

              {loading ? (
                <div className="flex min-h-[220px] items-center justify-center">
                  <div className="flex items-center gap-3 text-slate-300">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Loading posted jobs...
                  </div>
                </div>
              ) : jobs.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-white/10 bg-slate-900/30 p-8 text-center">
                  <Briefcase className="mx-auto h-10 w-10 text-slate-500" />
                  <h3 className="mt-4 text-xl font-semibold">No jobs yet</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Start by posting your first job.
                  </p>
                  <Link
                    to="/post-job"
                    className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-5 py-3 font-semibold text-white"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Post Job
                  </Link>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {jobs.slice(0, 4).map((job) => (
                    <div
                      key={job._id}
                      className="rounded-3xl border border-white/10 bg-slate-900/40 p-5"
                    >
                      <h3 className="text-lg font-bold">{job.title}</h3>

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
                      </div>

                      <p className="mt-4 line-clamp-3 text-sm text-slate-400">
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
        </div>
      </div>
    </div>
  );
};

export default EmployerProfilePage;
