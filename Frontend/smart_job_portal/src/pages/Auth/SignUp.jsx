import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Briefcase,
  Building2,
  Upload,
  Image as ImageIcon,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Check,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import uploadImage from "../../utils/uploadImage";
import { getDashboardRouteByRole, getErrorMessage } from "../../utils/helper";
import GoogleAuthButton from "../../components/GoogleAuthButton";
import heroImage from "../../assets/hero.png";

const SignUp = () => {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { register, loginWithGoogle } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "jobseeker",
    agreeTerms: false,
    profilePicture: null,
  });

  const [formState, setFormState] = useState({
    loading: false,
    errors: {},
    showPassword: false,
    showConfirmPassword: false,
    success: false,
    imagePreview: "",
    googleLoading: false,
  });

  const validateName = (name) => {
    if (!name.trim()) return "Full name is required";
    if (name.trim().length < 3) return "Name must be at least 3 characters";
    return "";
  };

  const validateEmail = (email) => {
    if (!email.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Please enter a valid email";
    return "";
  };

  const validatePassword = (password) => {
    if (!password.trim()) return "Password is required";
    if (password.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const validateConfirmPassword = (password, confirmPassword) => {
    if (!confirmPassword.trim()) return "Please confirm your password";
    if (password !== confirmPassword) return "Passwords do not match";
    return "";
  };

  const validateRole = (role) => {
    if (!role) return "Please select your role";
    if (!["jobseeker", "employer"].includes(role))
      return "Invalid role selected";
    return "";
  };

  const validateProfilePicture = (file) => {
    if (!file) return "";

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    const maxSize = 5 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      return "Only JPG, PNG, and WEBP files are allowed";
    }

    if (file.size > maxSize) {
      return "Image size must be less than 5MB";
    }

    return "";
  };

  const validateForm = () => {
    const errors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(
        formData.password,
        formData.confirmPassword,
      ),
      role: validateRole(formData.role),
      profilePicture: validateProfilePicture(formData.profilePicture),
      agreeTerms: !formData.agreeTerms ? "You must accept the terms" : "",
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

  const handleRoleSelect = (role) => {
    setFormData((prev) => ({
      ...prev,
      role,
    }));

    setFormState((prev) => ({
      ...prev,
      errors: {
        ...prev.errors,
        role: "",
        general: "",
      },
      success: false,
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageError = validateProfilePicture(file);

    if (imageError) {
      setFormState((prev) => ({
        ...prev,
        errors: {
          ...prev.errors,
          profilePicture: imageError,
        },
      }));
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setFormData((prev) => ({
      ...prev,
      profilePicture: file,
    }));

    setFormState((prev) => ({
      ...prev,
      imagePreview: imageUrl,
      errors: {
        ...prev.errors,
        profilePicture: "",
      },
      success: false,
    }));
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
      let avatarUrl = "";

      if (formData.profilePicture) {
        avatarUrl = await uploadImage(formData.profilePicture);
      }

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role,
        avatar: avatarUrl,
      };

      const user = await register(payload);

      setFormState((prev) => ({
        ...prev,
        loading: false,
        success: true,
      }));

      toast.success(
        user?.role === "jobseeker"
          ? "Job Seeker account created successfully"
          : "Employer account created successfully",
      );

      navigate(getDashboardRouteByRole(user?.role), { replace: true });
    } catch (error) {
      const message = getErrorMessage(error, "Signup failed");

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

  const handleGoogleSignUp = async (response) => {
    const roleError = validateRole(formData.role);

    if (roleError || !formData.agreeTerms) {
      setFormState((prev) => ({
        ...prev,
        errors: {
          ...prev.errors,
          role: roleError,
          agreeTerms: !formData.agreeTerms ? "You must accept the terms" : "",
        },
      }));
      toast.error("Please choose a role and accept the terms first");
      return;
    }

    if (!response?.credential) {
      toast.error("Google sign-up was cancelled");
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
        role: formData.role,
      });

      toast.success(
        user?.role === "jobseeker"
          ? "Job Seeker account created with Google"
          : "Employer account created with Google",
      );

      navigate(getDashboardRouteByRole(user?.role), { replace: true });
    } catch (error) {
      const message = getErrorMessage(error, "Google sign-up failed");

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
          <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
            <div className="relative hidden min-h-[920px] overflow-hidden border-r border-white/10 lg:block">
              <img
                src={heroImage}
                alt="Career workspace"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.28)_0%,rgba(2,6,23,0.58)_32%,rgba(2,6,23,0.94)_100%)]" />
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
                    Create your profile with purpose
                  </div>

                  <h1 className="mt-8 max-w-xl text-4xl font-black leading-tight xl:text-5xl">
                    Create an account that fits how you work.
                  </h1>

                  <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
                    Join as a job seeker or employer, upload your profile photo,
                    and step into a cleaner platform built for modern hiring.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-5 backdrop-blur-md">
                    <ShieldCheck className="mb-3 h-5 w-5 text-cyan-300" />
                    <p className="text-sm font-semibold text-white">
                      One sign-up, two journeys
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Choose job seeker or employer and get the flow that matches
                      your goals from the first screen.
                    </p>
                  </div>

                  <div className="grid gap-4 xl:grid-cols-2">
                    {[
                      "Set up your profile",
                      "Save and apply faster",
                      "Manage hiring clearly",
                      "Continue with Google",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/35 p-4 backdrop-blur-md"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                          <Check className="h-4 w-4" />
                        </span>
                        <span className="text-sm text-slate-200">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-5 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm leading-6 text-slate-300">
                        Build your identity once and keep your next step ready.
                      </p>
                      <ArrowRight className="h-5 w-5 text-fuchsia-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-8 lg:p-10">
              <div className="mx-auto w-full max-w-xl rounded-[24px] border border-slate-200/70 bg-white/85 p-6 shadow-2xl shadow-slate-200/50 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/45 dark:shadow-black/20 sm:p-8">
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

                  <h2 className="text-3xl font-bold text-white">
                    Create Account
                  </h2>
                  <p className="mt-2 text-slate-400">
                    Sign up and start using your portal
                  </p>
                </div>

                {formState.success && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-emerald-300"
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Account created successfully.</span>
                  </motion.div>
                )}

                {formState.errors.general && (
                  <div className="mb-6 flex items-center gap-3 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-red-300">
                    <AlertCircle className="h-5 w-5" />
                    <span>{formState.errors.general}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <label className="mb-3 block text-sm font-medium text-slate-200">
                        I am a
                      </label>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => handleRoleSelect("jobseeker")}
                          className={`rounded-2xl border p-4 text-left transition ${
                            formData.role === "jobseeker"
                              ? "border-cyan-400 bg-cyan-400/10"
                              : "border-white/10 bg-white/5 hover:bg-white/10"
                          }`}
                        >
                          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                            <Briefcase className="h-5 w-5" />
                          </div>
                          <h3 className="font-semibold text-white">Job Seeker</h3>
                          <p className="mt-1 text-sm text-slate-400">
                            Looking for opportunities
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleRoleSelect("employer")}
                          className={`rounded-2xl border p-4 text-left transition ${
                            formData.role === "employer"
                              ? "border-fuchsia-400 bg-fuchsia-400/10"
                              : "border-white/10 bg-white/5 hover:bg-white/10"
                          }`}
                        >
                          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                            <Building2 className="h-5 w-5" />
                          </div>
                          <h3 className="font-semibold text-white">Employer</h3>
                          <p className="mt-1 text-sm text-slate-400">
                            Hiring talent
                          </p>
                        </button>
                      </div>

                      {formState.errors.role && (
                        <p className="mt-2 flex items-center gap-2 text-sm text-red-400">
                          <AlertCircle className="h-4 w-4" />
                          {formState.errors.role}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-200">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className={`w-full rounded-2xl border bg-white/5 py-3.5 pl-12 pr-4 text-white placeholder:text-slate-500 outline-none transition duration-300 ${
                            formState.errors.name
                              ? "border-red-500/70 focus:ring-2 focus:ring-red-500/30"
                              : "border-white/10 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
                          }`}
                        />
                      </div>
                      {formState.errors.name && (
                        <p className="mt-2 flex items-center gap-2 text-sm text-red-400">
                          <AlertCircle className="h-4 w-4" />
                          {formState.errors.name}
                        </p>
                      )}
                    </div>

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
                          placeholder="Create a strong password"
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

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-200">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                          type={
                            formState.showConfirmPassword ? "text" : "password"
                          }
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          placeholder="Confirm your password"
                          className={`w-full rounded-2xl border bg-white/5 py-3.5 pl-12 pr-14 text-white placeholder:text-slate-500 outline-none transition duration-300 ${
                            formState.errors.confirmPassword
                              ? "border-red-500/70 focus:ring-2 focus:ring-red-500/30"
                              : "border-white/10 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFormState((prev) => ({
                              ...prev,
                              showConfirmPassword: !prev.showConfirmPassword,
                            }))
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                        >
                          {formState.showConfirmPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                      {formState.errors.confirmPassword && (
                        <p className="mt-2 flex items-center gap-2 text-sm text-red-400">
                          <AlertCircle className="h-4 w-4" />
                          {formState.errors.confirmPassword}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-3 block text-sm font-medium text-slate-200">
                      Profile Picture{" "}
                      <span className="text-slate-400">(Optional)</span>
                    </label>

                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5">
                        {formState.imagePreview ? (
                          <img
                            src={formState.imagePreview}
                            alt="Profile preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="h-7 w-7 text-slate-400" />
                        )}
                      </div>

                      <div className="flex-1">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".jpg,.jpeg,.png,.webp"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-200 transition hover:bg-white/10"
                        >
                          <Upload className="h-4 w-4" />
                          Upload Photo
                        </button>
                        <p className="mt-2 text-xs text-slate-400">
                          JPG, PNG, WEBP up to 5MB
                        </p>
                      </div>
                    </div>

                    {formState.errors.profilePicture && (
                      <p className="mt-2 flex items-center gap-2 text-sm text-red-400">
                        <AlertCircle className="h-4 w-4" />
                        {formState.errors.profilePicture}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 text-sm text-slate-300">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleInputChange}
                        className="mt-1 h-4 w-4 rounded border-white/20 bg-white/5 text-cyan-500 focus:ring-cyan-400"
                      />
                      <span>
                        I agree to the{" "}
                        <span className="font-medium text-cyan-300">
                          Terms & Conditions
                        </span>{" "}
                        and{" "}
                        <span className="font-medium text-cyan-300">
                          Privacy Policy
                        </span>
                      </span>
                    </label>

                    {formState.errors.agreeTerms && (
                      <p className="mt-2 flex items-center gap-2 text-sm text-red-400">
                        <AlertCircle className="h-4 w-4" />
                        {formState.errors.agreeTerms}
                      </p>
                    )}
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
                        Creating account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </motion.button>

                  <div className="flex items-center gap-4">
                    <div className="h-px flex-1 bg-white/10" />
                    <span className="text-sm text-slate-500">OR</span>
                    <div className="h-px flex-1 bg-white/10" />
                  </div>

                  <div>
                    <p className="mb-3 text-center text-sm text-slate-400">
                      Continue with Google as{" "}
                      <span className="font-semibold text-cyan-300">
                        {formData.role === "employer"
                          ? "an employer"
                          : "a job seeker"}
                      </span>
                    </p>
                    <GoogleAuthButton
                      onSuccess={handleGoogleSignUp}
                      disabled={formState.googleLoading}
                      text="signup_with"
                    />
                  </div>
                </form>

                <p className="mt-8 text-center text-sm text-slate-400">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-cyan-300 hover:text-cyan-200"
                  >
                    Sign in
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

export default SignUp;
