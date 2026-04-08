import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Building2,
  Briefcase,
  Bookmark,
  Loader2,
  Filter,
  IndianRupee,
} from "lucide-react";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";

const demoJobs = [
  {
    _id: "1",
    title: "Frontend Developer",
    company: "TechNova",
    location: "Dhaka, Bangladesh",
    category: "Engineering",
    jobType: "Full-Time",
    salary: "৳40,000 - ৳70,000",
    description:
      "Build responsive React applications and collaborate with backend teams to create smooth user experiences.",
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
      "Design intuitive product interfaces, wireframes, and prototypes for web and mobile platforms.",
  },
  {
    _id: "3",
    title: "Backend Developer",
    company: "CodeSphere",
    location: "Chattogram, Bangladesh",
    category: "IT & Software",
    jobType: "Full-Time",
    salary: "৳50,000 - ৳90,000",
    description:
      "Develop scalable Node.js APIs, integrate MongoDB, and maintain secure backend architecture.",
  },
  {
    _id: "4",
    title: "Digital Marketing Executive",
    company: "GrowFast",
    location: "Dhaka, Bangladesh",
    category: "Marketing",
    jobType: "Part-Time",
    salary: "৳25,000 - ৳45,000",
    description:
      "Plan campaigns, run ads, and analyze performance metrics across social and search channels.",
  },
  {
    _id: "5",
    title: "Product Intern",
    company: "LaunchPad",
    location: "Remote",
    category: "Product",
    jobType: "Internship",
    salary: "৳15,000 - ৳25,000",
    description:
      "Support the product team with research, documentation, and feature planning for new releases.",
  },
];

const JobSeekerDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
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

        // Change this endpoint later if your real route is different
        const res = await axiosInstance.get("/api/jobs");

        const jobsData = Array.isArray(res.data)
          ? res.data
          : res.data.jobs || [];

        setJobs(jobsData);
        setApiFailed(false);
      } catch (error) {
        setJobs(demoJobs);
        setApiFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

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
        job.category?.toLowerCase().includes(searchText);

      const matchesCategory =
        !filters.category || job.category === filters.category;

      const matchesJobType =
        !filters.jobType || job.jobType === filters.jobType;

      return matchesSearch && matchesCategory && matchesJobType;
    });
  }, [jobs, filters]);

  const toggleSaveJob = (jobId) => {
    setSavedJobs((prev) =>
      prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId],
    );
  };

  const handleApply = (job) => {
    alert(`Apply clicked for: ${job.title}`);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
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
              Job Seeker Dashboard
            </h1>
            <p className="mt-3 text-slate-400 max-w-2xl">
              Search jobs, explore opportunities, save positions you like, and
              start applying from one place.
            </p>
          </div>

          {apiFailed && (
            <div className="mb-6 rounded-2xl border border-yellow-400/20 bg-yellow-500/10 px-4 py-3 text-yellow-200">
              Backend jobs API is not ready or returned an error. Showing demo
              jobs for now.
            </div>
          )}

          <div className="mb-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 md:grid-cols-4 backdrop-blur-xl">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-slate-300">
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
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/70 py-3 pl-12 pr-4 text-white outline-none focus:border-cyan-400/50"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Category
              </label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none focus:border-cyan-400/50"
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
              <label className="mb-2 block text-sm text-slate-300">
                Job Type
              </label>
              <select
                name="jobType"
                value={filters.jobType}
                onChange={handleFilterChange}
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none focus:border-cyan-400/50"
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

          <div className="mb-6 flex items-center gap-2 text-slate-300">
            <Filter className="h-4 w-4" />
            <span>{filteredJobs.length} jobs found</span>
          </div>

          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="flex items-center gap-3 text-slate-300">
                <Loader2 className="h-6 w-6 animate-spin" />
                Loading jobs...
              </div>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
              <h3 className="text-2xl font-semibold">No jobs found</h3>
              <p className="mt-3 text-slate-400">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredJobs.map((job) => {
                const isSaved = savedJobs.includes(job._id);

                return (
                  <div
                    key={job._id}
                    className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/30"
                  >
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-bold text-white">
                          {job.title}
                        </h2>
                        <div className="mt-2 flex items-center gap-2 text-slate-300">
                          <Building2 className="h-4 w-4" />
                          <span>{job.company || "Company Name"}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleSaveJob(job._id)}
                        className={`rounded-2xl p-3 transition ${
                          isSaved
                            ? "bg-cyan-500/20 text-cyan-300"
                            : "bg-white/5 text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        <Bookmark className="h-5 w-5" />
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

                      <div className="flex items-center gap-2">
                        <IndianRupee className="h-4 w-4 text-emerald-300" />
                        <span>{job.salary || "Salary not specified"}</span>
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
                        onClick={() => handleApply(job)}
                        className="flex-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-4 py-3 font-semibold text-white transition hover:opacity-95"
                      >
                        Apply Now
                      </button>

                      <button
                        onClick={() => toggleSaveJob(job._id)}
                        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-200 transition hover:bg-white/10"
                      >
                        {isSaved ? "Saved" : "Save"}
                      </button>
                    </div>
                  </div>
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
