import React from "react";
import {
  Briefcase,
  Building2,
  Clock3,
  MapPin,
  Wallet,
  BadgeCheck,
  CalendarClock,
  Target,
  Users,
} from "lucide-react";
import { formatSalary } from "../../../utils/formatSalary";

const JobPreviewCard = ({ formData, completion = 0 }) => {
  const requirements =
    typeof formData.requirements === "string"
      ? formData.requirements
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

  const responsibilities =
    typeof formData.responsibilities === "string"
      ? formData.responsibilities
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

  const skills =
    typeof formData.skills === "string"
      ? formData.skills
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

  const benefits =
    typeof formData.benefits === "string"
      ? formData.benefits
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

  return (
    <div className="overflow-hidden rounded-[32px] border border-slate-200/70 bg-white/85 shadow-xl shadow-slate-200/40 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-none">
      <div className="relative border-b border-slate-200/70 p-6 dark:border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-fuchsia-500/10" />
        <div className="absolute -top-10 right-0 h-28 w-28 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-20 w-20 rounded-full bg-fuchsia-500/20 blur-3xl" />

        <div className="relative">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
              Live Preview
            </span>

            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              {completion}% completed
            </span>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-slate-200 bg-white text-white dark:border-white/10 dark:bg-white/5">
              <Building2 className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {formData.company || "Company Name"}
              </p>

              <h3 className="mt-1 text-2xl font-bold leading-tight text-slate-900 dark:text-white">
                {formData.title || "Your Job Title"}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {formData.jobType ? (
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-700 dark:text-cyan-300">
                    {formData.jobType}
                  </span>
                ) : null}

                {formData.category ? (
                  <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-700 dark:text-fuchsia-300">
                    {formData.category}
                  </span>
                ) : null}

                {formData.location ? (
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                    {formData.location}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              icon: <Wallet className="h-5 w-5 text-cyan-600 dark:text-cyan-300" />,
              label: "Salary",
              value: formatSalary(formData.salary, "Salary Range"),
            },
            {
              icon: <MapPin className="h-5 w-5 text-fuchsia-600 dark:text-fuchsia-300" />,
              label: "Location",
              value: formData.location || "Location",
            },
            {
              icon: <Briefcase className="h-5 w-5 text-emerald-600 dark:text-emerald-300" />,
              label: "Job Type",
              value: formData.jobType || "Job Type",
            },
            {
              icon: <Clock3 className="h-5 w-5 text-amber-600 dark:text-amber-300" />,
              label: "Status",
              value: "Ready to publish",
            },
            {
              icon: <Target className="h-5 w-5 text-blue-600 dark:text-blue-300" />,
              label: "Experience",
              value: formData.experienceLevel || "Any Level",
            },
            {
              icon: <Users className="h-5 w-5 text-cyan-600 dark:text-cyan-300" />,
              label: "Openings",
              value: formData.openings || "1",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-900/40"
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-900/40 sm:col-span-2">
            <div className="flex items-center gap-3">
              <CalendarClock className="h-5 w-5 text-pink-600 dark:text-pink-300" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Apply Before
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {formData.applicationDeadline || "Deadline not set"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              About the role
            </h4>
          </div>

          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            {formData.description ||
              "Your job description will appear here. Add a clear summary, what the candidate will work on, and why this opportunity is exciting."}
          </p>
        </div>

        {requirements.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              Requirements
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {requirements.slice(0, 5).map((item, index) => (
                <li key={index} className="flex gap-2">
                  <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {skills.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              Skills
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.slice(0, 8).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-700 dark:text-cyan-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {responsibilities.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              Responsibilities
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {responsibilities.slice(0, 5).map((item, index) => (
                <li key={index} className="flex gap-2">
                  <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {benefits.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              Benefits
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {benefits.slice(0, 4).map((item, index) => (
                <li key={index} className="flex gap-2">
                  <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-fuchsia-500/10 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Candidate-facing preview
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                This card helps you review how your listing feels before
                publishing.
              </p>
            </div>

            <button
              type="button"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-white"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobPreviewCard;
