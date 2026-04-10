import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Clock,
  MapPin,
  Wallet,
  Building2,
} from "lucide-react";
import axiosInstance from "../../../utils/axiosInstance";
import { API_PATHS } from "../../../utils/apiPath";
import { getJobImage } from "../../../utils/jobImages";
import { formatSalary } from "../../../utils/formatSalary";

const formatPostedTime = (date) => {
  if (!date) return "Recently added";

  const postedDate = new Date(date);
  const now = new Date();
  const diffHours = Math.max(1, Math.round((now - postedDate) / (1000 * 60 * 60)));

  if (diffHours < 24) return `${diffHours} hours ago`;

  const diffDays = Math.round(diffHours / 24);
  if (diffDays < 7) return `${diffDays} days ago`;

  return postedDate.toLocaleDateString();
};

const FeaturedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    let isMounted = true;

    const fetchJobs = async () => {
      try {
        const res = await axiosInstance.get(API_PATHS.JOBS.GET_ALL);
        const liveJobs = (res.data?.jobs || [])
          .filter((job) => job.status === "active")
          .slice(0, 6);

        if (isMounted) {
          setJobs(liveJobs);
        }
      } catch (error) {
        if (isMounted) {
          setJobs([]);
        }
      }
    };

    fetchJobs();

    return () => {
      isMounted = false;
    };
  }, []);

  const featuredJobs = useMemo(() => {
    if (jobs.length) {
      return jobs.map((job) => ({
        id: job._id,
        title: job.title || "Open role",
        company: job.company || "Hiring team",
        location: job.location || "Flexible",
        type: job.jobType || "Full-Time",
        salary: formatSalary(job.salary, "Salary shared during hiring"),
        posted: formatPostedTime(job.createdAt),
        tags: (job.skills || []).slice(0, 3),
        image: getJobImage(job),
      }));
    }

    return [
      {
        id: "frontend-engineer",
        title: "Frontend Engineer",
        company: "PixelCraft Labs",
        location: "Remote",
        type: "Full-Time",
        salary: "$4,500 - $6,500",
        posted: "2 days ago",
        tags: ["React", "Tailwind", "UI"],
        image: getJobImage({ title: "Frontend Engineer", category: "engineering" }),
      },
      {
        id: "product-designer",
        title: "Product Designer",
        company: "Northstar Studio",
        location: "New York, USA",
        type: "Contract",
        salary: "$3,000 - $4,800",
        posted: "4 days ago",
        tags: ["Figma", "UX", "Research"],
        image: getJobImage({ title: "Product Designer", category: "design" }),
      },
      {
        id: "backend-developer",
        title: "Backend Developer",
        company: "CloudNest",
        location: "Dhaka, Bangladesh",
        type: "Full-Time",
        salary: "$2,500 - $4,200",
        posted: "1 week ago",
        tags: ["Node.js", "MongoDB", "API"],
        image: getJobImage({ title: "Backend Developer", category: "engineering" }),
      },
    ];
  }, [jobs]);

  const filterOptions = useMemo(() => {
    const values = featuredJobs.flatMap((job) => [job.type, ...(job.tags || [])]);
    return ["All", ...[...new Set(values.filter(Boolean))].slice(0, 5)];
  }, [featuredJobs]);

  const visibleJobs = useMemo(() => {
    if (activeFilter === "All") return featuredJobs;

    return featuredJobs.filter(
      (job) => job.type === activeFilter || job.tags.includes(activeFilter),
    );
  }, [activeFilter, featuredJobs]);

  const compactJobs = visibleJobs.slice(0, 6);

  return (
    <section className="relative overflow-hidden py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.08),transparent_24%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
              Featured jobs
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Fresh roles in a cleaner view
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
              Browse active opportunities without the extra visual weight. This
              section is shorter, easier to scan, and built around the details
              people care about first.
            </p>
          </div>

          <Link
            to="/find-jobs"
            className="inline-flex w-fit items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-300/40 transition hover:-translate-y-0.5 hover:shadow-xl dark:bg-white dark:text-slate-950 dark:shadow-none"
          >
            View all jobs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "bg-slate-950 text-white shadow-lg shadow-slate-300/40 dark:bg-white dark:text-slate-950 dark:shadow-none"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:bg-blue-500/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {compactJobs.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {compactJobs.map((job) => (
              <article
                key={job.id}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-lg shadow-slate-200/35 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:shadow-none dark:hover:border-blue-500/40"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={job.image}
                    alt={job.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                  <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/60 text-white backdrop-blur-md">
                      <BriefcaseBusiness className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-100 backdrop-blur-md">
                      {job.type}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                      Featured role
                    </p>
                    <h3 className="mt-2 line-clamp-2 text-2xl font-bold text-white">
                      {job.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                    <Building2 className="h-4 w-4 text-blue-500" />
                    <span className="truncate">{job.company}</span>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-blue-500" />
                      <span className="truncate">{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wallet className="h-4 w-4 shrink-0 text-violet-500" />
                      <span className="truncate">{formatSalary(job.salary)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-amber-500" />
                      <span>{job.posted}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex min-h-[34px] flex-wrap gap-2">
                    {(job.tags.length ? job.tags : ["Hiring"]).slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/find-jobs"
                    className="mt-6 inline-flex items-center gap-2 self-start rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:text-slate-100 dark:hover:border-blue-400 dark:hover:bg-blue-500/10 dark:hover:text-blue-200"
                  >
                    View role
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-lg shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            <p className="text-slate-600 dark:text-slate-300">
              No featured roles available right now.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedJobs;
