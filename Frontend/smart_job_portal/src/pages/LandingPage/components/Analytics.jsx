import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Briefcase,
  Target,
  Building2,
  Radio,
  RefreshCw,
} from "lucide-react";
import useLiveAnalytics from "../../../hooks/useLiveAnalytics";

const Analytics = () => {
  const { summary, loading } = useLiveAnalytics();

  const formatCompactNumber = (value) =>
    new Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: value >= 1000 ? 1 : 0,
    }).format(value || 0);

  const stats = [
    {
      icon: Users,
      title: "Active Users",
      value: formatCompactNumber(summary.totalUsers),
      growth: `${summary.activeCandidates} seekers`,
      color: "blue",
    },
    {
      icon: Briefcase,
      title: "Jobs Posted",
      value: formatCompactNumber(summary.totalJobs),
      growth: `${summary.openPositions} open now`,
      color: "violet",
    },
    {
      icon: Target,
      title: "Successful Hires",
      value: formatCompactNumber(summary.successfulHires),
      growth: `${summary.interviewsScheduled} interviews`,
      color: "emerald",
    },
    {
      icon: TrendingUp,
      title: "Match Rate",
      value: `${summary.matchRate}%`,
      growth: `${summary.totalApplications} applications`,
      color: "orange",
    },
  ];

  const bottomStats = [
    {
      value: formatCompactNumber(summary.activeEmployers),
      label: "Active Employers",
      className: "border-cyan-400/20 bg-cyan-500/10 text-cyan-300",
    },
    {
      value: formatCompactNumber(summary.interviewsScheduled),
      label: "Interview Pipeline",
      className: "border-violet-400/20 bg-violet-500/10 text-violet-300",
    },
    {
      value: formatCompactNumber(summary.remoteJobs),
      label: "Remote Roles",
      className: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
    },
    {
      value: "30s",
      label: "Live Refresh",
      className: "border-orange-400/20 bg-orange-500/10 text-orange-300",
    },
  ];

  const colorStyles = {
    blue: {
      iconBg:
        "bg-blue-500/15 border border-blue-400/20 text-blue-300 shadow-blue-500/20",
      badge: "bg-blue-500/15 text-blue-300 border border-blue-400/20",
      glow: "group-hover:shadow-blue-500/20",
      ring: "group-hover:border-blue-400/40",
    },
    violet: {
      iconBg:
        "bg-violet-500/15 border border-violet-400/20 text-violet-300 shadow-violet-500/20",
      badge: "bg-violet-500/15 text-violet-300 border border-violet-400/20",
      glow: "group-hover:shadow-violet-500/20",
      ring: "group-hover:border-violet-400/40",
    },
    emerald: {
      iconBg:
        "bg-emerald-500/15 border border-emerald-400/20 text-emerald-300 shadow-emerald-500/20",
      badge: "bg-emerald-500/15 text-emerald-300 border border-emerald-400/20",
      glow: "group-hover:shadow-emerald-500/20",
      ring: "group-hover:border-emerald-400/40",
    },
    orange: {
      iconBg:
        "bg-orange-500/15 border border-orange-400/20 text-orange-300 shadow-orange-500/20",
      badge: "bg-orange-500/15 text-orange-300 border border-orange-400/20",
      glow: "group-hover:shadow-orange-500/20",
      ring: "group-hover:border-orange-400/40",
    },
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.16),transparent_25%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.14),transparent_25%),radial-gradient(circle_at_bottom_center,rgba(16,185,129,0.12),transparent_30%),linear-gradient(to_bottom,#020617,#0f172a,#020617)]" />

      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm font-medium text-cyan-300 backdrop-blur-md">
            <Radio className="h-4 w-4" />
            Real-time hiring intelligence
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Platform{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Analytics
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Live platform totals pulled from jobs, users, and applications,
            with automatic refresh so the homepage reflects what is happening
            right now.
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-400">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh every 30 seconds
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <Building2 className="h-4 w-4" />
            {summary.refreshedAt
              ? `Last sync ${new Date(summary.refreshedAt).toLocaleTimeString()}`
              : "Waiting for live data"}
          </span>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => {
            const style = colorStyles[stat.color];

            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12, duration: 0.6 }}
                viewport={{ once: true }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:bg-white/10 hover:shadow-2xl ${style.glow} ${style.ring}`}
              >
                {/* Card glow */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute -left-10 top-0 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
                  <div className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-white/5 blur-2xl" />
                </div>

                <div className="relative z-10">
                  <div className="mb-6 flex items-start justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition duration-300 group-hover:scale-110 group-hover:rotate-3 ${style.iconBg}`}
                    >
                      <stat.icon className="h-7 w-7" />
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold backdrop-blur-md ${style.badge}`}
                    >
                      {stat.growth}
                    </span>
                  </div>

                  <h3 className="mb-2 text-3xl font-extrabold tracking-tight text-white">
                    {stat.value}
                  </h3>

                  <p className="text-sm font-medium text-slate-300">
                    {stat.title}
                  </p>

                  <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-white/80 to-white/10 transition-all duration-500 group-hover:w-24" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Extra bottom panel */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
        >
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-2xl font-bold sm:text-3xl">
                Smarter insights for faster hiring decisions
              </h3>
              <p className="mt-4 max-w-2xl text-slate-300">
                This version stays honest about platform activity. It reads from
                your real database and keeps the section visually calm, legible,
                and current for both job seekers and employers.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {bottomStats.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-2xl border p-4 text-center ${item.className}`}
                >
                  <p className="text-2xl font-bold">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-300">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Analytics;
