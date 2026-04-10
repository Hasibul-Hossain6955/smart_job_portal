import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowRight,
  Users,
  BriefcaseBusiness,
  TrendingUp,
  MapPin,
  Building2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../../context/AuthContext";
import axiosInstance from "../../../utils/axiosInstance";
import { API_PATHS } from "../../../utils/apiPath";
import { getJobImage } from "../../../utils/jobImages";
import useLiveAnalytics from "../../../hooks/useLiveAnalytics";

const formatCompactNumber = (value) =>
  new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: value >= 1000 ? 1 : 0,
  }).format(value || 0);

const formatPostedTime = (date) => {
  if (!date) return "Recently added";

  const postedDate = new Date(date);
  const now = new Date();
  const diffHours = Math.max(1, Math.round((now - postedDate) / (1000 * 60 * 60)));

  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.round(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return postedDate.toLocaleDateString();
};

const Hero = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { summary } = useLiveAnalytics();
  const [jobs, setJobs] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchJobs = async () => {
      try {
        const res = await axiosInstance.get(API_PATHS.JOBS.GET_ALL);
        const liveJobs = (res.data?.jobs || [])
          .filter((job) => job.status === "active")
          .slice(0, 5);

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

  useEffect(() => {
    if (jobs.length <= 1) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % jobs.length);
    }, 4000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [jobs.length]);

  useEffect(() => {
    if (!jobs.length) {
      setActiveIndex(0);
      return;
    }

    if (activeIndex >= jobs.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, jobs.length]);

  const heroSlides = useMemo(() => {
    if (jobs.length) {
      return jobs.map((job) => ({
        id: job._id,
        title: job.title || "Open role",
        company: job.company || "Hiring team",
        location: job.location || "Location flexible",
        type: job.jobType || "Full-Time",
        category: job.category || "Hiring now",
        skills: Array.isArray(job.skills) ? job.skills.slice(0, 2) : [],
        posted: formatPostedTime(job.createdAt),
        image: getJobImage(job),
      }));
    }

    return [
      {
        id: "fallback-1",
        title: "Frontend Engineer",
        company: "Modern Product Team",
        location: "Remote",
        type: "Full-Time",
        category: "Engineering",
        skills: ["React", "UI"],
        posted: "Live now",
        image: getJobImage({ title: "Frontend Engineer", category: "engineering" }),
      },
      {
        id: "fallback-2",
        title: "Data Analyst",
        company: "Insight Lab",
        location: "Dhaka, Bangladesh",
        type: "Hybrid",
        category: "Analytics",
        skills: ["SQL", "BI"],
        posted: "Live now",
        image: getJobImage({ title: "Data Analyst", category: "analytics" }),
      },
      {
        id: "fallback-3",
        title: "Product Designer",
        company: "Creative Studio",
        location: "Remote",
        type: "Contract",
        category: "Design",
        skills: ["Figma", "UX"],
        posted: "Live now",
        image: getJobImage({ title: "Product Designer", category: "design" }),
      },
    ];
  }, [jobs]);

  const currentSlide = heroSlides[activeIndex] || heroSlides[0];

  const quickFilters = useMemo(() => {
    const values = heroSlides.flatMap((slide) => [slide.category, slide.type]);
    return [...new Set(values.filter(Boolean))].slice(0, 6);
  }, [heroSlides]);

  const stats = [
    {
      id: 1,
      icon: <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
      value: formatCompactNumber(summary.activeCandidates),
      label: "Active Candidates",
    },
    {
      id: 2,
      icon: (
        <BriefcaseBusiness className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
      ),
      value: formatCompactNumber(summary.openPositions),
      label: "Open Positions",
    },
    {
      id: 3,
      icon: <TrendingUp className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
      value: formatCompactNumber(summary.successfulHires),
      label: "Successful Hires",
    },
  ];

  const handlePostJob = () => {
    if (!isAuthenticated) {
      toast("Please login as employer to post a job");
      navigate("/login");
      return;
    }

    if (user?.role === "employer") {
      navigate("/post-job");
      return;
    }

    toast.error("Only employers can post jobs");
    navigate("/profile");
  };

  const handleHeroSearch = () => {
    navigate("/find-jobs");
    if (searchValue.trim()) {
      toast.success(`Opening jobs for "${searchValue.trim()}"`);
    }
  };

  return (
    <section className="relative overflow-hidden bg-transparent">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-200/30 blur-3xl dark:bg-blue-500/10" />
        <div className="absolute top-32 right-20 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl dark:bg-purple-500/10" />
        <div className="absolute bottom-10 left-20 h-72 w-72 rounded-full bg-indigo-200/20 blur-3xl dark:bg-indigo-500/10" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="py-8 md:py-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative min-h-[360px] overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 shadow-2xl shadow-slate-950/30 sm:min-h-[440px] lg:min-h-[540px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0"
                >
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/35 to-slate-950/95" />
                </motion.div>
              </AnimatePresence>

              <div className="relative flex min-h-[360px] flex-col justify-between p-6 sm:min-h-[440px] sm:p-8 lg:min-h-[540px]">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-sm font-semibold text-cyan-200">
                    Auto job carousel
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === 0 ? heroSlides.length - 1 : prev - 1,
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/60 text-white transition hover:bg-slate-900"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % heroSlides.length)
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/60 text-white transition hover:bg-slate-900"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
                    Live opportunity
                  </p>
                  <h2 className="mt-4 max-w-3xl text-3xl font-black text-white sm:text-4xl lg:text-5xl">
                    {currentSlide.title}
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-200">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5">
                      <Building2 className="h-4 w-4" />
                      {currentSlide.company}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5">
                      <MapPin className="h-4 w-4" />
                      {currentSlide.location}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5">
                      {currentSlide.type}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5">
                      {currentSlide.category}
                    </span>
                    {currentSlide.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-7 text-slate-300">
                    Posted {currentSlide.posted}. Browse current openings and
                    jump into the roles teams are actively hiring for.
                  </p>
                </div>

                <div>
                  <div className="mb-4 flex items-center gap-2">
                    {heroSlides.map((slide, index) => (
                      <button
                        key={slide.id}
                        onClick={() => setActiveIndex(index)}
                        className={`h-2.5 rounded-full transition-all ${
                          index === activeIndex
                            ? "w-10 bg-cyan-300"
                            : "w-2.5 bg-white/35"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => navigate("/find-jobs")}
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-slate-100"
                  >
                    Explore this market
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-10 text-center"
            >
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                Find Your Dream Job or
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                  Perfect Hire
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-gray-600 dark:text-gray-300 md:text-lg">
                Explore live opportunities, search the market from the first
                screen, and move through a homepage that feels active instead
                of static.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mx-auto mt-7 max-w-4xl rounded-[24px] border border-white/60 bg-white/80 p-4 shadow-xl shadow-slate-200/50 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70 dark:shadow-none"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleHeroSearch();
                    }}
                    placeholder="Search roles, skills, companies, or locations"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-slate-900 outline-none transition focus:border-blue-400/40 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
                  />
                </div>
                <button
                  onClick={handleHeroSearch}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-200/50 transition hover:scale-[1.01] dark:shadow-none"
                >
                  Search jobs
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                  Quick explore
                </span>
                {quickFilters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => {
                      setSearchValue(filter);
                      navigate("/find-jobs");
                    }}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:bg-blue-500/10"
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <button
                onClick={() => navigate("/find-jobs")}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-blue-200/50 transition hover:scale-[1.02] hover:shadow-xl"
              >
                <Search className="h-5 w-5" />
                Find Jobs
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                onClick={handlePostJob}
                className="inline-flex items-center rounded-2xl border border-gray-200 bg-white/90 px-7 py-4 text-base font-semibold text-gray-800 shadow-sm transition hover:border-gray-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-900/80 dark:text-white dark:hover:border-gray-600"
              >
                Post a Job
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3"
            >
              {stats.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[24px] border border-white/60 bg-white/70 p-5 text-center shadow-sm backdrop-blur-md transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900/70"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-500/10">
                    {item.icon}
                  </div>

                  <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
