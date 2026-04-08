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
  Sparkles,
} from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { getDashboardRouteByRole, getErrorMessage } from "../../utils/helper";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [formState, setFormState] = useState({
    loading: false,
    errors: {},
    showPassword: false,
    success: false,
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

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl"
        >
          <div className="grid lg:grid-cols-2">
            <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-fuchsia-500/20 p-10 xl:p-14 border-r border-white/10">
              <div>
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                  <Sparkles className="h-4 w-4" />
                  Smart Hiring Platform
                </div>

                <h1 className="text-4xl xl:text-5xl font-bold leading-tight">
                  Welcome back to your
                  <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
                    JobPortal
                  </span>
                </h1>

                <p className="mt-6 max-w-lg text-slate-300 text-base leading-7">
                  Access your dashboard, manage applications, track openings,
                  and continue your hiring journey with a premium experience.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <ShieldCheck className="mt-1 h-5 w-5 text-cyan-300" />
                  <div>
                    <h3 className="font-semibold text-white">Secure Access</h3>
                    <p className="text-sm text-slate-300">
                      Protected login flow with smooth validation and
                      user-friendly feedback.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Briefcase className="mt-1 h-5 w-5 text-fuchsia-300" />
                  <div>
                    <h3 className="font-semibold text-white">
                      Professional UI
                    </h3>
                    <p className="text-sm text-slate-300">
                      Modern design crafted for a high-end job portal and
                      recruiter platform.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 md:p-10 lg:p-12">
              <div className="mx-auto w-full max-w-md">
                <div className="mb-8">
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

                <div className="grid grid-cols-2 gap-4">
                  <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10">
                    Google
                  </button>
                  <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10">
                    LinkedIn
                  </button>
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
