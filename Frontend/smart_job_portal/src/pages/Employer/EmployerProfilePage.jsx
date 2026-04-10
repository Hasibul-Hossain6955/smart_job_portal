import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  ChartNoAxesCombined,
  CheckCircle2,
  Eye,
  Globe2,
  Loader2,
  MapPin,
  Megaphone,
  PlusCircle,
  Settings,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { getErrorMessage } from "../../utils/helper";

const formatCompanyInitials = (name = "") => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "JP";
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};

const getCompletion = (user) => {
  const fields = [
    user?.name,
    user?.email,
    user?.companyName,
    user?.companyDescription,
    user?.companyLogo || user?.avatar,
    user?.location,
  ];

  return Math.round((fields.filter(Boolean).length / fields.length) * 100);
};

const EmployerProfilePage = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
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

  const fetchApplications = async () => {
    try {
      const res = await axiosInstance.get(
        API_PATHS.APPLICATIONS.GET_EMPLOYER_APPLICATIONS,
      );
      setApplications(res?.data?.applications || []);
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to load applicant notifications"));
    }
  };

  useEffect(() => {
    fetchMyJobs();
    fetchApplications();
  }, []);

  const companyName = user?.companyName || "Company profile";
  const logo = user?.companyLogo || user?.avatar;
  const completion = getCompletion(user);

  const stats = useMemo(() => {
    const remoteJobs = jobs.filter((job) => job.jobType === "Remote").length;
    const fullTimeJobs = jobs.filter((job) => job.jobType === "Full-Time").length;
    const categories = new Set(jobs.map((job) => job.category).filter(Boolean));
    const locations = new Set(jobs.map((job) => job.location).filter(Boolean));

    return {
      totalJobs: jobs.length,
      remoteJobs,
      fullTimeJobs,
      categories: categories.size,
      locations: locations.size,
    };
  }, [jobs]);

  const hiringSignals = [
    {
      label: "Open roles",
      value: stats.totalJobs,
      detail: "Live job posts",
      icon: BriefcaseBusiness,
    },
    {
      label: "Remote roles",
      value: stats.remoteJobs,
      detail: "Flexible openings",
      icon: Globe2,
    },
    {
      label: "Full-time roles",
      value: stats.fullTimeJobs,
      detail: "Core team hiring",
      icon: CalendarClock,
    },
    {
      label: "Hiring tracks",
      value: stats.categories,
      detail: "Departments active",
      icon: Target,
    },
  ];

  const profileChecks = [
    {
      label: "Company identity",
      complete: Boolean(user?.companyName && logo),
    },
    {
      label: "Public story",
      complete: Boolean(user?.companyDescription),
    },
    {
      label: "Location clarity",
      complete: Boolean(user?.location),
    },
    {
      label: "Active opportunities",
      complete: jobs.length > 0,
    },
  ];

  const recentJobs = jobs.slice(0, 4);
  const unreadApplications = applications.filter(
    (application) => application.employerUnread,
  );
  const recentApplications = applications.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <Header />

      <main className="relative overflow-hidden border-t border-slate-200/70 dark:border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8fbff_0%,#eef4ff_44%,#f8fafc_100%)] dark:bg-[linear-gradient(180deg,#020617_0%,#101828_46%,#111827_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)]" />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <section className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white/85 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20">
            <div className="relative min-h-[260px] p-6 sm:p-8 lg:p-10">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.14),rgba(59,130,246,0.08)_45%,rgba(236,72,153,0.16))]" />
              <div className="absolute right-8 top-8 hidden h-36 w-36 rounded-full border border-white/10 lg:block" />
              <div className="absolute bottom-8 right-28 hidden h-20 w-20 rounded-full border border-cyan-300/20 lg:block" />

              <div className="relative grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-sm font-medium text-cyan-700 dark:text-cyan-200">
                    <Sparkles className="h-4 w-4" />
                    Employer brand profile
                  </p>

                  <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-white/15 dark:bg-slate-950/60">
                      {logo ? (
                        <img
                          src={logo}
                          alt={companyName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl font-black text-cyan-700 dark:text-cyan-200">
                          {formatCompanyInitials(companyName)}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h1 className="break-words text-3xl font-black tracking-tight sm:text-5xl">
                          {companyName}
                        </h1>
                        {completion >= 80 && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-700 dark:text-emerald-200">
                            <BadgeCheck className="h-4 w-4" />
                            Verified-ready
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
                        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-white/10 dark:bg-slate-950/40">
                          <Building2 className="h-4 w-4 text-cyan-300" />
                          {user?.name || "Employer"}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-white/10 dark:bg-slate-950/40">
                          <MapPin className="h-4 w-4 text-cyan-300" />
                          {user?.location || "Location not added"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                    {user?.companyDescription ||
                      "Tell candidates what your company builds, who you serve, and why great people should join your team."}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      to="/post-job"
                      className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300"
                    >
                      <PlusCircle className="h-4 w-4" />
                      Post a role
                    </Link>
                    <Link
                      to="/manage-jobs"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                    >
                      <Eye className="h-4 w-4" />
                      Manage jobs
                    </Link>
                    <Link
                      to="/applicants"
                      className="relative inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-400/15 dark:text-emerald-100"
                    >
                      <Bell className="h-4 w-4" />
                      Applicant inbox
                      {unreadApplications.length > 0 && (
                        <span className="absolute -right-2 -top-2 rounded-full bg-emerald-400 px-2 py-0.5 text-xs font-black text-slate-950">
                          {unreadApplications.length}
                        </span>
                      )}
                    </Link>
                    <Link
                      to="/edit-employer-profile"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-950/60"
                    >
                      <Settings className="h-4 w-4" />
                      Edit brand
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-5 dark:border-white/10 dark:bg-slate-950/55">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Brand strength</p>
                      <h2 className="mt-1 text-3xl font-black">{completion}%</h2>
                    </div>
                    <ChartNoAxesCombined className="h-8 w-8 text-cyan-600 dark:text-cyan-300" />
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-cyan-400"
                      style={{ width: `${completion}%` }}
                    />
                  </div>

                  <div className="mt-5 space-y-3">
                    {profileChecks.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04]"
                      >
                        <span className="text-sm text-slate-600 dark:text-slate-300">
                          {item.label}
                        </span>
                        <CheckCircle2
                          className={`h-4 w-4 ${
                            item.complete ? "text-emerald-300" : "text-slate-600"
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {hiringSignals.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200/70 bg-white/85 p-5 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/10"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                      <h2 className="mt-2 text-3xl font-black">{item.value}</h2>
                    </div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-600 dark:text-cyan-300">
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{item.detail}</p>
                </div>
              );
            })}
          </section>

          <section className="mt-6 rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-700 dark:text-emerald-200">
                  <Bell className="h-4 w-4" />
                  {unreadApplications.length} new notification
                  {unreadApplications.length === 1 ? "" : "s"}
                </p>
                <h2 className="mt-4 text-2xl font-black">
                  Candidate activity
                </h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  New applications for your posted jobs appear here first.
                </p>
              </div>
              <Link
                to="/applicants"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-emerald-300"
              >
                Open inbox
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-5 grid gap-3">
              {recentApplications.length > 0 ? (
                recentApplications.map((application) => (
                  <Link
                    key={application._id}
                    to="/applicants"
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/70 bg-slate-50 p-4 transition hover:bg-white dark:border-white/10 dark:bg-slate-950/35 dark:hover:bg-white/10"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold">
                        {application.applicant?.name || "Applicant"} applied
                      </p>
                      <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
                        {application.job?.title || "Job role"}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                        application.employerUnread
                          ? "bg-emerald-400 text-slate-950"
                          : "bg-slate-200 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                      }`}
                    >
                      {application.employerUnread ? "New" : application.status}
                    </span>
                  </Link>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500 dark:border-white/10 dark:bg-slate-950/25 dark:text-slate-400">
                  No candidate applications yet.
                </div>
              )}
            </div>
          </section>

          <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
            <div className="rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-300">
                    Hiring newsroom
                  </p>
                  <h2 className="mt-2 text-2xl font-black">Active roles</h2>
                </div>
                <Link
                  to="/manage-jobs"
                  className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  View all
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {loading ? (
                <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50 dark:border-white/10 dark:bg-slate-950/40">
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Loading hiring activity...
                  </div>
                </div>
              ) : recentJobs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-white/10 dark:bg-slate-950/40">
                  <Megaphone className="mx-auto h-11 w-11 text-slate-500" />
                  <h3 className="mt-4 text-xl font-bold">
                    Build your first hiring campaign
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Publish a role to activate your employer profile and give
                    candidates a clear reason to connect with your team.
                  </p>
                  <Link
                    to="/post-job"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Post first role
                  </Link>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {recentJobs.map((job) => (
                    <Link
                      key={job._id}
                      to="/manage-jobs"
                      className="group rounded-2xl border border-slate-200/70 bg-slate-50 p-5 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white hover:shadow-lg hover:shadow-slate-200/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-cyan-400/40 dark:hover:bg-slate-900/80 dark:hover:shadow-cyan-950/20"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-200">
                            {job.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            {job.company || companyName}
                          </p>
                        </div>
                        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-200">
                          {job.jobType || "Role"}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <span className="rounded-full bg-slate-100 px-3 py-1 transition-colors group-hover:bg-cyan-50 dark:bg-white/10 dark:group-hover:bg-white/10">
                          {job.location || "Location TBD"}
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 transition-colors group-hover:bg-cyan-50 dark:bg-white/10 dark:group-hover:bg-white/10">
                          {job.category || "General"}
                        </span>
                      </div>

                      <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {job.description || "No description added yet."}
                      </p>

                      <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 transition-transform group-hover:translate-x-0.5 dark:text-cyan-200">
                        Open in manage jobs
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <aside className="space-y-6">
              <div className="rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-300">
                  Candidate promise
                </p>
                <h2 className="mt-2 text-2xl font-black">
                  A better first impression
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Candidates trust employers who explain the mission, hiring
                  process, and role expectations clearly. This profile now acts
                  like a public hiring lobby for your company.
                </p>

                <div className="mt-5 space-y-3">
                  {[
                    "Clear company story",
                    "Visible hiring activity",
                    "Fast path to open roles",
                    "Brand trust indicators",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-slate-50 px-3 py-3 dark:border-white/10 dark:bg-slate-950/40"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                      <span className="text-sm text-slate-600 dark:text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/70 text-cyan-700 dark:bg-slate-950/50 dark:text-cyan-200">
                    <Users className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">Talent magnet mode</h3>
                    <p className="mt-2 text-sm leading-6 text-cyan-800 dark:text-cyan-50/80">
                      Keep the profile above 80% and publish at least one role
                      to make your company feel credible to candidates.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </section>
        </div>
      </main>
    </div>
  );
};

export default EmployerProfilePage;
