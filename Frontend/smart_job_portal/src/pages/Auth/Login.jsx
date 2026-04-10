import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Briefcase,
  Building2,
  Sparkles,
  ArrowRight,
  BarChart3,
  MessageSquare,
} from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { getDashboardRouteByRole, getErrorMessage } from "../../utils/helper";
import GoogleAuthButton from "../../components/GoogleAuthButton";
import heroImage from "../../assets/hero.png";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginWithGoogle } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
    googleRole: "jobseeker",
  });

  const [formState, setFormState] = useState({
    loading: false,
    errors: {},
    showPassword: false,
    success: false,
    googleLoading: false,
  });

  const validateEmail = (email) => {
    if (!email.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (password) => {
    if (!password.trim()) return "Password is required";
    if (password.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setFormState((prev) => ({
      ...prev,
      errors: {
        ...prev.errors,
        [name]: "",
        general: "",
      },
      success: false,
    }));
  };

  const validateForm = () => {
    const errors = {
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(errors).filter(([_, value]) => value),
    );

    setFormState((prev) => ({
      ...prev,
      errors: filteredErrors,
    }));

    return Object.keys(filteredErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setFormState((prev) => ({
      ...prev,
      loading: true,
      success: false,
      errors: {},
    }));

    try {
      const user = await login({
        email: formData.email,
        password: formData.password,
      });

      setFormState((prev) => ({
        ...prev,
        loading: false,
        success: true,
      }));

      toast.success("Login successful");

      const redirectPath =
        location.state?.from?.pathname || getDashboardRouteByRole(user?.role);

      navigate(redirectPath, { replace: true });
    } catch (error) {
      const message = getErrorMessage(error, "Login failed");

      setFormState((prev) => ({
        ...prev,
        loading: false,
        errors: {
          ...prev.errors,
          general: message,
        },
      }));

      toast.error(message);
    }
  };

  const handleGoogleLogin = async (response) => {
    if (!response?.credential) {
      toast.error("Google sign-in was cancelled");
      return;
    }

    setFormState((prev) => ({
      ...prev,
      googleLoading: true,
      errors: {},
    }));

    try {
      const user = await loginWithGoogle({
        credential: response.credential,
        role: formData.googleRole,
      });

      toast.success("Google sign-in successful");

      const redirectPath =
        location.state?.from?.pathname || getDashboardRouteByRole(user?.role);

      navigate(redirectPath, { replace: true });
    } catch (error) {
      const message = getErrorMessage(error, "Google sign-in failed");

      setFormState((prev) => ({
        ...prev,
        errors: {
          ...prev.errors,
          general: message,
        },
      }));

      toast.error(message);
    } finally {
      setFormState((prev) => ({
        ...prev,
        googleLoading: false,
      }));
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8fbff_0%,#eef4ff_45%,#f8fafc_100%)] dark:bg-[linear-gradient(180deg,#020617_0%,#0b1120_45%,#111827_100%)]" />
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/20" />
        <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl dark:bg-fuchsia-500/20" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-500/8 blur-3xl dark:bg-blue-500/10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px]" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-7xl overflow-hidden rounded-[28px] border border-slate-200/70 bg-white/80 shadow-2xl shadow-slate-200/50 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05] dark:shadow-black/30"
        >
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative hidden min-h-[820px] overflow-hidden border-r border-white/10 lg:block">
              <img
                src={heroImage}
                alt="JobPortal workspace"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.3)_0%,rgba(2,6,23,0.55)_30%,rgba(2,6,23,0.92)_100%)]" />
              <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
                <div>
                  <Link to="/" className="inline-flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-fuchsia-500 text-lg font-black text-white">
                      JP
                    </span>
                    <span>
                      <span className="block text-2xl font-black">JobPortal</span>
                      <span className="block text-sm text-slate-300">
                        Find jobs. Hire smarter.
                      </span>
                    </span>
                  </Link>

                  <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                    <Sparkles className="h-4 w-4" />
                    Return to your hiring flow
                  </div>

                  <h1 className="mt-8 max-w-xl text-4xl font-black leading-tight xl:text-5xl">
                    Sign in to continue your next move.
                  </h1>

                  <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
                    Pick up where you left off, review live jobs, manage saved
                    roles, and keep your hiring or job search moving without
                    friction.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid gap-4 xl:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-5 backdrop-blur-md">
                      <ShieldCheck className="mb-3 h-5 w-5 text-cyan-300" />
                      <p className="text-sm font-semibold text-white">
                        Protected account access
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        Smooth validation, clear errors, and secure account
                        entry.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-5 backdrop-blur-md">
                      <BarChart3 className="mb-3 h-5 w-5 text-fuchsia-300" />
                      <p className="text-sm font-semibold text-white">
                        Live platform visibility
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        Track jobs, applications, and employer activity in one
                        place.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-5 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Designed for job seekers and employers
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-300">
                          One account system, two clear journeys, and a calmer
                          way to get back to work.
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-cyan-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-8 lg:p-10">
              <div className="mx-auto w-full max-w-lg rounded-[24px] border border-slate-200/70 bg-white/85 p-6 shadow-2xl shadow-slate-200/50 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/45 dark:shadow-black/20 sm:p-8">
                <div className="mb-8">
                  <Link
                    to="/"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white lg:hidden"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-fuchsia-500 text-xs font-black text-white">
                      JP
                    </span>
                    Back to JobPortal
                  </Link>

                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
                    <Lock className="h-7 w-7 text-white" />
                  </div>

                  <h2 className="text-3xl font-bold text-white">Sign In</h2>
                  <p className="mt-2 text-slate-400">
                    Login to continue to your account
                  </p>
                </div>

                {formState.success && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-emerald-300"
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Login successful.</span>
                  </motion.div>
                )}

                {formState.errors.general && (
                  <div className="mb-6 flex items-center gap-3 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-red-300">
                    <AlertCircle className="h-5 w-5" />
                    <span>{formState.errors.general}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        className={`w-full rounded-2xl border bg-white/5 py-3.5 pl-12 pr-4 text-white placeholder:text-slate-500 outline-none transition duration-300 ${
                          formState.errors.email
                            ? "border-red-500/70 focus:ring-2 focus:ring-red-500/30"
                            : "border-white/10 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
                        }`}
                      />
                    </div>
                    {formState.errors.email && (
                      <p className="mt-2 flex items-center gap-2 text-sm text-red-400">
                        <AlertCircle className="h-4 w-4" />
                        {formState.errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                      <input
                        type={formState.showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Enter your password"
                        className={`w-full rounded-2xl border bg-white/5 py-3.5 pl-12 pr-14 text-white placeholder:text-slate-500 outline-none transition duration-300 ${
                          formState.errors.password
                            ? "border-red-500/70 focus:ring-2 focus:ring-red-500/30"
                            : "border-white/10 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setFormState((prev) => ({
                            ...prev,
                            showPassword: !prev.showPassword,
                          }))
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                      >
                        {formState.showPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                    {formState.errors.password && (
                      <p className="mt-2 flex items-center gap-2 text-sm text-red-400">
                        <AlertCircle className="h-4 w-4" />
                        {formState.errors.password}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <label className="flex items-center gap-3 text-sm text-slate-300">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleInputChange}
                        className="h-4 w-4 rounded border-white/20 bg-white/5 text-cyan-500 focus:ring-cyan-400"
                      />
                      Remember me
                    </label>

                    <span className="text-sm font-medium text-cyan-300">
                      Secure login
                    </span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    whileHover={{ scale: 1.01 }}
                    type="submit"
                    disabled={formState.loading}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-4 py-3.5 font-semibold text-white shadow-lg shadow-cyan-500/20 transition disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {formState.loading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </motion.button>
                </form>

                <div className="my-8 flex items-center gap-4">
                  <div className="h-px flex-1 bg-white/10" />
                  <span className="text-sm text-slate-500">OR</span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                      <MessageSquare className="h-4 w-4 text-cyan-300" />
                      Continue with Google
                    </div>
                    <p className="text-sm leading-6 text-slate-400">
                      Choose how new Google users should enter the platform.
                    </p>
                  </div>

                  <div>
                    <p className="mb-3 text-sm font-medium text-slate-200">
                      New Google users continue as
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            googleRole: "jobseeker",
                          }))
                        }
                        className={`rounded-2xl border p-3 text-left transition ${
                          formData.googleRole === "jobseeker"
                            ? "border-cyan-400 bg-cyan-400/10 text-cyan-100"
                            : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        <Briefcase className="mb-2 h-4 w-4" />
                        <span className="text-sm font-semibold">
                          Job seeker
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            googleRole: "employer",
                          }))
                        }
                        className={`rounded-2xl border p-3 text-left transition ${
                          formData.googleRole === "employer"
                            ? "border-fuchsia-400 bg-fuchsia-400/10 text-fuchsia-100"
                            : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        <Building2 className="mb-2 h-4 w-4" />
                        <span className="text-sm font-semibold">Employer</span>
                      </button>
                    </div>
                  </div>

                  <GoogleAuthButton
                    onSuccess={handleGoogleLogin}
                    disabled={formState.googleLoading}
                  />
                </div>

                <p className="mt-8 text-center text-sm text-slate-400">
                  Don&apos;t have an account?{" "}
                  <Link
                    to="/signup"
                    className="font-semibold text-cyan-300 hover:text-cyan-200"
                  >
                    Create one
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
