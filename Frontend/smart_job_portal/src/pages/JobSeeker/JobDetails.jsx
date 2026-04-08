import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  MapPin,
  Building2,
  Briefcase,
  IndianRupee,
  Bookmark,
  Loader2,
  CalendarDays,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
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
    requirements: [
      "Strong knowledge of React and JavaScript",
      "Experience with REST APIs",
      "Understanding of responsive design",
      "Familiarity with Git and modern frontend workflows",
    ],
    responsibilities: [
      "Develop and maintain frontend features",
      "Work with backend developers and designers",
      "Improve UI performance",
      "Write clean and reusable code",
    ],
    postedAt: "2025-08-01",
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
    requirements: [
      "Experience with Figma or Adobe XD",
      "Strong visual design sense",
      "Knowledge of design systems",
    ],
    responsibilities: [
      "Create wireframes and prototypes",
      "Design user-centered interfaces",
      "Collaborate with product and engineering teams",
    ],
    postedAt: "2025-08-03",
  },
];

const JobDetails = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [apiFailed, setApiFailed] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(`/api/jobs/${jobId}`);
        setJob(res.data?.job || res.data);
        setApiFailed(false);
      } catch (error) {
        const fallback =
          demoJobs.find((item) => item._id === jobId) || demoJobs[0];
        setJob(fallback);
        setApiFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  const handleApply = () => {
    alert(`Apply clicked for: ${job?.title}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Header />
        <div className="flex min-h-[80vh] items-center justify-center">
          <div className="flex items-center gap-3 text-slate-300">
            <Loader2 className="h-6 w-6 animate-spin" />
            Loading job details...
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Header />
        <div className="mx-auto max-w-5xl px-4 py-12">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <h2 className="text-2xl font-bold">Job not found</h2>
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

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <div className="relative">
        <div className="absolute inset-0">
          <div className="absolute -top-16 left-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute top-24 right-10 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 py-10">
          <button
            onClick={() => navigate("/find-jobs")}
            className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-200 transition hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Jobs
          </button>

          {apiFailed && (
            <div className="mb-6 rounded-2xl border border-yellow-400/20 bg-yellow-500/10 px-4 py-3 text-yellow-200">
              Backend job details API is not ready. Showing demo data.
            </div>
          )}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div>
                <h1 className="text-3xl font-bold">{job.title}</h1>

                <div className="mt-4 space-y-3 text-slate-300">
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
                    <IndianRupee className="h-4 w-4 text-emerald-300" />
                    <span>{job.salary || "Salary not specified"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-yellow-300" />
                    <span>
                      Posted:{" "}
                      {job.postedAt
                        ? new Date(job.postedAt).toLocaleDateString()
                        : "Recently"}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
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
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSaved((prev) => !prev)}
                  className={`rounded-2xl px-4 py-3 transition ${
                    saved
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                  }`}
                >
                  <Bookmark className="h-5 w-5" />
                </button>

                <button
                  onClick={handleApply}
                  className="rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3 font-semibold text-white"
                >
                  Apply Now
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-6">
                <h2 className="text-xl font-semibold">Job Description</h2>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {job.description || "No description available."}
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-6">
                <h2 className="text-xl font-semibold">Requirements</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {(
                    job.requirements || ["Requirements will be added soon."]
                  ).map((item, index) => (
                    <li key={index} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/40 p-6">
              <h2 className="text-xl font-semibold">Responsibilities</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {(
                  job.responsibilities || [
                    "Responsibilities will be added soon.",
                  ]
                ).map((item, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-fuchsia-400" />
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
