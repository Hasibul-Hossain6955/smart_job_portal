import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileText,
  Layers3,
  Loader2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { getErrorMessage } from "../../utils/helper";
import JobPreviewCard from "./components/JobPreviewCard";
import JobPostTips from "./components/JobPostTips";
import JobStepIndicator from "./components/JobStepIndicator";

const jobTypeOptions = [
  "Remote",
  "Full-Time",
  "Part-Time",
  "Contract",
  "Internship",
];

const categoryOptions = [
  "Engineering",
  "Design",
  "Marketing",
  "Sales",
  "IT & Software",
  "Customer Service",
  "Product",
  "Operations",
  "Finance",
  "HR",
  "Other",
];

const inputClassName =
  "w-full rounded-2xl border border-white/10 bg-slate-900/70 py-3.5 pl-12 pr-4 text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-4 focus:ring-cyan-500/10";

const textareaClassName =
  "w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3.5 text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-4 focus:ring-cyan-500/10";

const selectClassName =
  "w-full appearance-none rounded-2xl border border-white/10 bg-slate-900/70 py-3.5 pl-12 pr-4 text-white outline-none transition-all focus:border-cyan-400/40 focus:ring-4 focus:ring-cyan-500/10";

const initialFormData = {
  title: "",
  company: "",
  location: "",
  category: "",
  jobType: "",
  salary: "",
  description: "",
  requirements: "",
  responsibilities: "",
};

const JobPostingForm = () => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const totalSteps = 4;

  const completion = useMemo(() => {
    const values = Object.values(formData);
    const filled = values.filter((value) => String(value).trim() !== "").length;
    return Math.round((filled / values.length) * 100);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const splitLinesToArray = (text) => {
    return text
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item !== "");
  };

  const validateStep = () => {
    if (currentStep === 1) {
      if (!formData.title || !formData.company || !formData.location) {
        toast.error("Please fill in title, company, and location");
        return false;
      }
    }

    if (currentStep === 2) {
      if (!formData.category || !formData.jobType || !formData.salary) {
        toast.error("Please fill in category, job type, and salary");
        return false;
      }
    }

    if (currentStep === 3) {
      if (!formData.description.trim()) {
        toast.error("Please add a job description");
        return false;
      }
    }

    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleStickyPublish = () => {
    if (currentStep !== 4) {
      toast("Move to the final step to publish");
      return;
    }

    const submitButton = document.getElementById("job-post-form-submit");
    if (submitButton) submitButton.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        ...formData,
        requirements: splitLinesToArray(formData.requirements),
        responsibilities: splitLinesToArray(formData.responsibilities),
      };

      await axiosInstance.post(API_PATHS.JOBS.CREATE, payload);

      toast.success("Job posted successfully");
      setFormData(initialFormData);
      setCurrentStep(1);
      navigate("/manage-jobs");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to post job"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute top-1/3 -right-16 h-96 w-96 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:42px_42px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 md:px-6 lg:px-8">
          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl"
              >
                <div className="absolute -top-16 right-0 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
                <div className="absolute bottom-0 left-10 h-32 w-32 rounded-full bg-fuchsia-500/20 blur-3xl" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />

                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                    <Sparkles className="h-4 w-4" />
                    Employer Job Studio
                  </div>

                  <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                    Create a job post that attracts better candidates
                  </h1>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                    Publish polished job listings with a guided workflow, live
                    preview, and employer-friendly posting tips.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                      Live Preview
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                      Step-by-step flow
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                      Better job visibility
                    </span>
                  </div>

                  <div className="mt-8 grid gap-3 md:grid-cols-3">
                    <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-4">
                      <div className="flex items-center gap-3">
                        <ShieldCheck className="h-5 w-5 text-cyan-300" />
                        <div>
                          <p className="text-sm font-medium text-white">
                            Secure Posting
                          </p>
                          <p className="text-xs text-slate-400">
                            Employer-only publishing flow
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-4">
                      <div className="flex items-center gap-3">
                        <ClipboardList className="h-5 w-5 text-fuchsia-300" />
                        <div>
                          <p className="text-sm font-medium text-white">
                            Guided Steps
                          </p>
                          <p className="text-xs text-slate-400">
                            Cleaner and faster form experience
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                        <div>
                          <p className="text-sm font-medium text-white">
                            Better Quality
                          </p>
                          <p className="text-xs text-slate-400">
                            Stronger job details attract fit candidates
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <JobStepIndicator currentStep={currentStep} />

              <motion.form
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                onSubmit={handleSubmit}
                className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:p-8"
              >
                {currentStep === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-xl font-semibold text-white">
                        Basic Information
                      </h2>
                      <p className="mt-1 text-sm text-slate-400">
                        Add the essential details candidates notice first.
                      </p>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-200">
                        Job Title
                      </label>
                      <div className="relative">
                        <Briefcase className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          placeholder="e.g. Backend Developer"
                          className={inputClassName}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-200">
                        Company
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="e.g. TechNova Ltd."
                          className={inputClassName}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-200">
                        Location
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          placeholder="e.g. Dhaka, Bangladesh / Remote"
                          className={inputClassName}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-xl font-semibold text-white">
                        Role Details
                      </h2>
                      <p className="mt-1 text-sm text-slate-400">
                        Define the structure of the role and the offer.
                      </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-200">
                          Category
                        </label>
                        <div className="relative">
                          <Layers3 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                          <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className={selectClassName}
                          >
                            <option value="" className="text-black">
                              Select category
                            </option>
                            {categoryOptions.map((item) => (
                              <option
                                key={item}
                                value={item}
                                className="text-black"
                              >
                                {item}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-200">
                          Job Type
                        </label>
                        <div className="relative">
                          <Briefcase className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                          <select
                            name="jobType"
                            value={formData.jobType}
                            onChange={handleChange}
                            className={selectClassName}
                          >
                            <option value="" className="text-black">
                              Select job type
                            </option>
                            {jobTypeOptions.map((item) => (
                              <option
                                key={item}
                                value={item}
                                className="text-black"
                              >
                                {item}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-200">
                        Salary
                      </label>
                      <div className="relative">
                        <Wallet className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          name="salary"
                          value={formData.salary}
                          onChange={handleChange}
                          placeholder="e.g. ৳40,000 - ৳70,000"
                          className={inputClassName}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-xl font-semibold text-white">
                        Description & Expectations
                      </h2>
                      <p className="mt-1 text-sm text-slate-400">
                        Help candidates understand what they will do and what
                        success looks like.
                      </p>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-200">
                        Job Description
                      </label>
                      <div className="relative">
                        <FileText className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          rows={7}
                          placeholder="Write a compelling description of the role, the team, and why this opportunity is valuable."
                          className="w-full rounded-2xl border border-white/10 bg-slate-900/70 py-3.5 pl-12 pr-4 text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-4 focus:ring-cyan-500/10"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-200">
                          Requirements
                        </label>
                        <textarea
                          name="requirements"
                          value={formData.requirements}
                          onChange={handleChange}
                          rows={7}
                          placeholder={`React knowledge\nREST API experience\nGit and collaboration`}
                          className={textareaClassName}
                        />
                        <p className="mt-2 text-xs text-slate-500">
                          One item per line makes the job post easier to scan.
                        </p>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-200">
                          Responsibilities
                        </label>
                        <textarea
                          name="responsibilities"
                          value={formData.responsibilities}
                          onChange={handleChange}
                          rows={7}
                          placeholder={`Build scalable features\nCollaborate with the team\nMaintain code quality`}
                          className={textareaClassName}
                        />
                        <p className="mt-2 text-xs text-slate-500">
                          Use concise, action-based lines for better
                          readability.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-xl font-semibold text-white">
                        Final Review
                      </h2>
                      <p className="mt-1 text-sm text-slate-400">
                        Review how your listing feels before publishing it live.
                      </p>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-slate-900/30 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-white">
                            Ready to publish?
                          </p>
                          <p className="mt-1 text-sm text-slate-400">
                            Your job will be saved and shown in your employer
                            dashboard.
                          </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                          Completion: {completion}%
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>

                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white transition-all hover:scale-[1.01]"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      id="job-post-form-submit"
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3.5 font-semibold text-white transition-all hover:scale-[1.01] disabled:opacity-70"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Publishing...
                        </>
                      ) : (
                        <>
                          Publish Job
                          <ArrowRight className="h-5 w-5" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </motion.form>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="space-y-6 xl:sticky xl:top-24 xl:self-start"
            >
              <JobPreviewCard formData={formData} completion={completion} />
              <JobPostTips />
            </motion.div>
          </div>

          <div className="sticky bottom-0 z-30 mt-8 border border-white/10 bg-slate-950/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6 lg:px-8">
              <div>
                <p className="text-sm font-medium text-white">
                  Form Completion: {completion}%
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Complete all important details before publishing your role.
                </p>
              </div>

              <button
                type="button"
                onClick={handleStickyPublish}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3 font-semibold text-white transition-all hover:scale-[1.01]"
              >
                Publish Job
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobPostingForm;
