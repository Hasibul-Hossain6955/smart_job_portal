import React from "react";
import { MapPin, BriefcaseBusiness, IndianRupee } from "lucide-react";
import { useNavigate } from "react-router-dom";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "NovaStack",
    location: "Remote",
    type: "Full Time",
    salary: "40K - 70K",
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "CloudAxis",
    location: "Bangalore",
    type: "Hybrid",
    salary: "55K - 90K",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "PixelForge",
    location: "Dhaka",
    type: "On Site",
    salary: "30K - 60K",
  },
];

const FeaturedJobs = () => {
  const navigate = useNavigate();

  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-900/40 dark:bg-indigo-950/30 dark:text-indigo-300">
              Featured opportunities
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
              Explore jobs from top companies
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
              Browse curated roles with better visibility into salary, job type,
              and location.
            </p>
          </div>

          <button
            onClick={() => navigate("/find-jobs")}
            className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
          >
            View all jobs
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="rounded-[28px] border border-white/60 bg-white/75 p-6 shadow-lg shadow-slate-200/30 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/65 dark:shadow-none"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20">
                  <BriefcaseBusiness className="h-6 w-6" />
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                  {job.type}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                {job.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                {job.company}
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <IndianRupee className="h-4 w-4" />
                  {job.salary}
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => navigate("/find-jobs")}
                  className="flex-1 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5"
                >
                  Apply now
                </button>

                <button
                  onClick={() => navigate("/find-jobs")}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedJobs;
