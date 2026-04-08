import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  Users,
  BriefcaseBusiness,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../../context/AuthContext";

const stats = [
  {
    id: 1,
    icon: <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
    value: "2.4M+",
    label: "Active Candidates",
  },
  {
    id: 2,
    icon: (
      <BriefcaseBusiness className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
    ),
    value: "50K+",
    label: "Open Positions",
  },
  {
    id: 3,
    icon: (
      <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
    ),
    value: "150K+",
    label: "Successful Hires",
  },
];

const Hero = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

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

  return (
    <section className="relative overflow-hidden bg-transparent">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-200/30 blur-3xl dark:bg-blue-500/10" />
        <div className="absolute top-32 right-20 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl dark:bg-purple-500/10" />
        <div className="absolute bottom-10 left-20 h-72 w-72 rounded-full bg-indigo-200/20 blur-3xl dark:bg-indigo-500/10" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex min-h-[calc(100vh-88px)] flex-col items-center justify-center text-center py-16 md:py-24">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white"
          >
            Find Your Dream Job or
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Perfect Hire
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-2xl text-base md:text-lg leading-7 text-gray-600 dark:text-gray-300"
          >
            Connect talented professionals with innovative companies. Your next
            career move or perfect candidate is just one click away.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <button
              onClick={() => navigate("/find-jobs")}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-blue-200/50 hover:scale-[1.02] hover:shadow-xl transition"
            >
              <Search className="h-5 w-5" />
              Find Jobs
              <ArrowRight className="h-5 w-5" />
            </button>

            <button
              onClick={handlePostJob}
              className="inline-flex items-center rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-900/80 px-7 py-4 text-base font-semibold text-gray-800 dark:text-white shadow-sm hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-md transition"
            >
              Post a Job
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 grid w-full max-w-3xl grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {stats.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-white/60 dark:border-gray-800 bg-white/70 dark:bg-gray-900/70 p-6 shadow-sm backdrop-blur-md hover:-translate-y-1 hover:shadow-lg transition"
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
    </section>
  );
};

export default Hero;
