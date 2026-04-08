import React, { useEffect, useState } from "react";
import {
  Bookmark,
  Building2,
  MapPin,
  Briefcase,
  Loader2,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";

const demoSavedJobs = [
  {
    _id: "1",
    title: "Frontend Developer",
    company: "TechNova",
    location: "Dhaka, Bangladesh",
    category: "Engineering",
    jobType: "Full-Time",
    salary: "৳40,000 - ৳70,000",
    description:
      "Build responsive React applications and collaborate with backend teams.",
  },
  {
    _id: "2",
    title: "UI/UX Designer",
    company: "PixelCraft",
    location: "Remote",
    category: "Design",
    jobType: "Remote",
    salary: "৳35,000 - ৳60,000",
    description:
      "Design intuitive product interfaces and user-centered workflows.",
  },
];

const SavedJobs = () => {
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiFailed, setApiFailed] = useState(false);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get("/api/saved-jobs");
        const jobsData = Array.isArray(res.data)
          ? res.data
          : res.data.savedJobs || [];
        setSavedJobs(jobsData);
        setApiFailed(false);
      } catch (error) {
        setSavedJobs(demoSavedJobs);
        setApiFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedJobs();
  }, []);

  const handleRemove = async (jobId) => {
    try {
      await axiosInstance.delete(`/api/saved-jobs/${jobId}`);
      setSavedJobs((prev) => prev.filter((job) => job._id !== jobId));
    } catch (error) {
      setSavedJobs((prev) => prev.filter((job) => job._id !== jobId));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <div className="relative">
        <div className="absolute inset-0">
          <div className="absolute -top-16 left-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute top-24 right-10 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Saved Jobs</h1>
            <p className="mt-3 text-slate-400">
              Review your bookmarked opportunities in one place.
            </p>
          </div>

          {apiFailed && (
            <div className="mb-6 rounded-2xl border border-yellow-400/20 bg-yellow-500/10 px-4 py-3 text-yellow-200">
              Saved jobs backend is not ready. Showing demo data.
            </div>
          )}

          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="flex items-center gap-3 text-slate-300">
                <Loader2 className="h-6 w-6 animate-spin" />
                Loading saved jobs...
              </div>
            </div>
          ) : savedJobs.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
              <Bookmark className="mx-auto h-12 w-12 text-slate-400" />
              <h2 className="mt-4 text-2xl font-semibold">No saved jobs yet</h2>
              <p className="mt-3 text-slate-400">
                Save jobs from the dashboard and they will appear here.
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
              {savedJobs.map((job) => (
                <div
                  key={job._id}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold">{job.title}</h2>
                      <div className="mt-2 flex items-center gap-2 text-slate-300">
                        <Building2 className="h-4 w-4" />
                        <span>{job.company || "Company Name"}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemove(job._id)}
                      className="rounded-2xl bg-red-500/10 p-3 text-red-300 transition hover:bg-red-500/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-3 text-sm text-slate-300">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-cyan-300" />
                      <span>{job.location || "Location not specified"}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-fuchsia-300" />
                      <span>{job.jobType || "Not specified"}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.category && (
                      <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                        {job.category}
                      </span>
                    )}
                    {job.jobType && (
                      <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-300">
                        {job.jobType}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 line-clamp-4 text-sm leading-7 text-slate-400">
                    {job.description || "No description available."}
                  </p>

                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={() => navigate(`/job/${job._id}`)}
                      className="flex-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-4 py-3 font-semibold text-white"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() => alert(`Apply clicked for: ${job.title}`)}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-200 transition hover:bg-white/10"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedJobs;
