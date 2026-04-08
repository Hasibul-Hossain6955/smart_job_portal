import React from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  MapPin,
  FileText,
  Briefcase,
  Edit3,
  Bookmark,
  Search,
  ArrowRight,
  Sparkles,
  Download,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Header from "../LandingPage/components/Header";

const UserProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const infoCards = [
    {
      icon: User,
      label: "Full Name",
      value: user?.name || "Not provided",
    },
    {
      icon: Mail,
      label: "Email",
      value: user?.email || "Not provided",
    },
    {
      icon: MapPin,
      label: "Location",
      value: user?.location || "Not added yet",
    },
    {
      icon: Briefcase,
      label: "Role",
      value: user?.role
        ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
        : "Jobseeker",
    },
  ];

  const quickActions = [
    {
      title: "Find Jobs",
      description: "Browse new job opportunities",
      icon: Search,
      onClick: () => navigate("/find-jobs"),
    },
    {
      title: "Saved Jobs",
      description: "Check your bookmarked jobs",
      icon: Bookmark,
      onClick: () => navigate("/saved-jobs"),
    },
    {
      title: "Edit Profile",
      description: "Update your personal details",
      icon: Edit3,
      onClick: () => navigate("/edit-profile"),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-20">
        <Header />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <Sparkles className="h-4 w-4" />
            Welcome to your profile space
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight">
            My Profile
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400 text-base sm:text-lg leading-7">
            View your personal information, manage your resume, and navigate
            quickly to the features you use most.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="xl:col-span-1 space-y-6"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-7 shadow-2xl">
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-cyan-400/40 bg-white/10 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user?.name || "User"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <User className="h-14 w-14 text-slate-300" />
                    )}
                  </div>
                  <div className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-emerald-400 border-4 border-slate-950" />
                </div>

                <h2 className="mt-5 text-3xl font-bold">
                  {user?.name || "No Name"}
                </h2>

                <p className="mt-2 text-cyan-300 text-lg capitalize">
                  {user?.role || "jobseeker"}
                </p>

                <div className="mt-6 flex w-full flex-col gap-3">
                  <button
                    onClick={() => navigate("/find-jobs")}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02]"
                  >
                    <Search className="h-4 w-4" />
                    Explore Jobs
                  </button>

                  <button
                    onClick={() => navigate("/saved-jobs")}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                  >
                    <Bookmark className="h-4 w-4" />
                    View Saved Jobs
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <p className="text-sm text-slate-400">Profile Status</p>
                <h3 className="mt-2 text-2xl font-bold text-emerald-300">
                  Active
                </h3>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <p className="text-sm text-slate-400">Resume</p>
                <h3 className="mt-2 text-2xl font-bold text-cyan-300">
                  {user?.resume ? "Added" : "Missing"}
                </h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="xl:col-span-2 space-y-6"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                <h3 className="text-2xl font-semibold">Personal Information</h3>

                <button
                  onClick={() => navigate("/edit-profile")}
                  className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-300 transition hover:bg-cyan-400/15"
                >
                  <Edit3 className="h-4 w-4" />
                  Edit Details
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {infoCards.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/30 hover:bg-white/[0.07]"
                    >
                      <div className="flex items-center gap-3 mb-3 text-cyan-300">
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <p className="text-slate-200 text-lg break-words">
                        {item.value}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-7 shadow-2xl">
              <h3 className="text-2xl font-semibold mb-5">About Me</h3>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3 mb-3 text-cyan-300">
                  <FileText className="h-5 w-5" />
                  <span className="font-medium">Bio</span>
                </div>

                <p className="text-slate-300 leading-8 text-base">
                  {user?.bio ||
                    "No bio added yet. Add a short introduction about yourself, your skills, experience, and the type of opportunities you are looking for."}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between gap-4 flex-wrap mb-5">
                <h3 className="text-2xl font-semibold">Resume</h3>

                {user?.resume && (
                  <a
                    href={user.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-sm font-medium text-cyan-300 hover:bg-white/15"
                  >
                    <Download className="h-4 w-4" />
                    View Resume
                  </a>
                )}
              </div>

              <div className="rounded-2xl border border-dashed border-cyan-400/30 bg-cyan-500/5 p-5">
                {user?.resume ? (
                  <p className="text-slate-200">
                    Your resume has been uploaded and is ready to use.
                  </p>
                ) : (
                  <p className="text-slate-400">
                    No resume uploaded yet. Add your resume to improve your job
                    applications and make your profile stronger.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-7 shadow-2xl">
              <h3 className="text-2xl font-semibold mb-5">Quick Actions</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;

                  return (
                    <motion.button
                      key={action.title}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      onClick={action.onClick}
                      className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left transition hover:border-cyan-400/30 hover:bg-white/[0.07]"
                    >
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h4 className="text-lg font-semibold text-white">
                        {action.title}
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {action.description}
                      </p>

                      <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-300">
                        Open
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
