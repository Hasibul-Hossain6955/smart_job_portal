import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BriefcaseBusiness,
  LogOut,
  Menu,
  X,
  User,
  ChevronDown,
  LayoutDashboard,
  Info,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../../context/AuthContext";
import {
  getDashboardRouteByRole,
  getProfileRouteByRole,
} from "../../../utils/helper";
import JobseekerNotifications from "../../../components/JobseekerNotifications";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const goToTopAndHome = () => {
    navigate("/");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const goToAbout = () => {
    navigate("/about");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
    setProfileOpen(false);
    setMobileOpen(false);
  };

  const navItems = [
    {
      label: "Home",
      path: "/",
      onClick: goToTopAndHome,
    },
    {
      label: "Find Jobs",
      path: "/find-jobs",
      onClick: () => navigate("/find-jobs"),
    },
    {
      label: "About",
      path: "/about",
      onClick: goToAbout,
    },
  ];

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    if (path === "/find-jobs") return location.pathname === "/find-jobs";
    if (path === "/about") return location.pathname === "/about";
    return false;
  };

  const userInitial = user?.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 shadow-sm backdrop-blur-xl transition-all duration-300 dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <motion.button
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            onClick={goToTopAndHome}
            className="flex cursor-pointer items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 shadow-md">
              <BriefcaseBusiness className="h-6 w-6 text-white" />
            </div>

            <div className="text-left">
              <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
                JobPortal
              </h1>
              <p className="hidden text-xs text-gray-500 dark:text-gray-400 sm:block">
                Find jobs. Hire smarter.
              </p>
            </div>
          </motion.button>

          <nav className="hidden items-center gap-3 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={item.onClick}
                className={`rounded-xl px-4 py-2 text-base font-medium transition ${
                  isActive(item.path)
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                    : "text-gray-700 hover:bg-gray-100 hover:text-blue-600 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-blue-400"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated && user?.role === "jobseeker" && (
              <div className="md:hidden">
                <JobseekerNotifications compact />
              </div>
            )}

            {isAuthenticated ? (
              <div className="hidden items-center gap-3 md:flex">
                {user?.role === "jobseeker" && <JobseekerNotifications />}

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate(getDashboardRouteByRole(user?.role))}
                  className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-md transition hover:shadow-lg"
                >
                  Dashboard
                </motion.button>

                <div className="relative">
                  <button
                    onClick={() => setProfileOpen((prev) => !prev)}
                    className="flex items-center gap-3 rounded-2xl border border-gray-300 bg-white px-3 py-2 shadow-sm transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:hover:bg-gray-800"
                  >
                    {user?.profilePhoto ? (
                      <img
                        src={user.profilePhoto}
                        alt={user?.name || "User"}
                        className="h-10 w-10 rounded-full border border-gray-200 object-cover dark:border-gray-700"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-sm font-bold text-white">
                        {userInitial}
                      </div>
                    )}

                    <div className="hidden text-left xl:block">
                      <p className="max-w-[140px] truncate text-sm font-semibold text-gray-900 dark:text-white">
                        {user?.name || "User"}
                      </p>
                      <p className="text-xs capitalize text-gray-500 dark:text-gray-400">
                        {user?.role || "member"}
                      </p>
                    </div>

                    <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900"
                      >
                        <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-800">
                          <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                            {user?.name}
                          </p>
                          <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                            {user?.email}
                          </p>
                        </div>

                        <button
                          onClick={() => {
                            navigate(getProfileRouteByRole(user?.role));
                            setProfileOpen(false);
                          }}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800"
                        >
                          <User className="h-4 w-4" />
                          Profile
                        </button>

                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 dark:hover:bg-red-500/10"
                        >
                          <LogOut className="h-4 w-4" />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="hidden items-center gap-3 md:flex">
                <button
                  onClick={() => navigate("/login")}
                  className="rounded-2xl border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  Login
                </button>

                <button
                  onClick={() => navigate("/signup")}
                  className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-md transition hover:shadow-lg"
                >
                  Sign Up
                </button>
              </div>
            )}

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-300 bg-white transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:hover:bg-gray-800 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 text-gray-700 dark:text-gray-200" />
              ) : (
                <Menu className="h-5 w-5 text-gray-700 dark:text-gray-200" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-900 lg:hidden"
            >
              <div className="flex flex-col p-3">
                {isAuthenticated && (
                  <div className="mb-3 flex items-center gap-3 rounded-2xl bg-gray-50 px-3 py-3 dark:bg-gray-800">
                    {user?.profilePhoto ? (
                      <img
                        src={user.profilePhoto}
                        alt={user?.name || "User"}
                        className="h-11 w-11 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-sm font-bold text-white">
                        {userInitial}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {user?.name}
                      </p>
                      <p className="text-xs capitalize text-gray-500 dark:text-gray-400">
                        {user?.role || "member"}
                      </p>
                    </div>
                  </div>
                )}

                <button
                  onClick={goToTopAndHome}
                  className="rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  Home
                </button>

                <button
                  onClick={() => navigate("/find-jobs")}
                  className="rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  Find Jobs
                </button>

                <button
                  onClick={goToAbout}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  <Info className="h-4 w-4" />
                  About Us
                </button>

                {isAuthenticated ? (
                  <>
                    <button
                      onClick={() =>
                        navigate(getDashboardRouteByRole(user?.role))
                      }
                      className="mt-2 flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </button>

                    <button
                      onClick={() => navigate(getProfileRouteByRole(user?.role))}
                      className="mt-2 flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 dark:border-gray-700 dark:text-gray-200"
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </button>

                    <button
                      onClick={handleLogout}
                      className="mt-2 flex items-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-medium text-red-600 dark:border-red-900"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => navigate("/login")}
                      className="mt-2 rounded-xl border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 dark:border-gray-700 dark:text-gray-200"
                    >
                      Login
                    </button>

                    <button
                      onClick={() => navigate("/signup")}
                      className="mt-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white"
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
