import React from "react";
import {
  Briefcase,
  Building2,
  Clock3,
  MapPin,
  Wallet,
  BadgeCheck,
} from "lucide-react";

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

  return (
    <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
      <div className="relative border-b border-white/10 p-6">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-fuchsia-500/10" />
        <div className="absolute -top-10 right-0 h-28 w-28 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-20 w-20 rounded-full bg-fuchsia-500/20 blur-3xl" />

        <div className="relative">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
              Live Preview
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              {completion}% completed
            </span>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-white">
              <Building2 className="h-6 w-6 text-cyan-300" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-400">
                {formData.company || "Company Name"}
              </p>

              <h3 className="mt-1 text-2xl font-bold leading-tight text-white">
                {formData.title || "Your Job Title"}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {formData.jobType ? (
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                    {formData.jobType}
                  </span>
                ) : null}

                {formData.category ? (
                  <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-300">
                    {formData.category}
                  </span>
                ) : null}

                {formData.location ? (
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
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
          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-4">
            <div className="flex items-center gap-3">
              <Wallet className="h-5 w-5 text-cyan-300" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Salary
                </p>
                <p className="text-sm font-medium text-white">
                  {formData.salary || "Salary Range"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-4">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-fuchsia-300" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Location
                </p>
                <p className="text-sm font-medium text-white">
                  {formData.location || "Location"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-4">
            <div className="flex items-center gap-3">
              <Briefcase className="h-5 w-5 text-emerald-300" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Job Type
                </p>
                <p className="text-sm font-medium text-white">
                  {formData.jobType || "Job Type"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-4">
            <div className="flex items-center gap-3">
              <Clock3 className="h-5 w-5 text-amber-300" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Status
                </p>
                <p className="text-sm font-medium text-white">
                  Ready to publish
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-cyan-300" />
            <h4 className="text-sm font-semibold text-white">About the role</h4>
          </div>

          <p className="text-sm leading-7 text-slate-400">
            {formData.description ||
              "Your job description will appear here. Add a clear summary, what the candidate will work on, and why this opportunity is exciting."}
          </p>
        </div>

        {requirements.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-white">Requirements</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              {requirements.slice(0, 5).map((item, index) => (
                <li key={index} className="flex gap-2">
                  <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {responsibilities.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-white">
              Responsibilities
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              {responsibilities.slice(0, 5).map((item, index) => (
                <li key={index} className="flex gap-2">
                  <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-fuchsia-500/10 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">
                Candidate-facing preview
              </p>
              <p className="mt-1 text-xs text-slate-400">
                This card helps you review how your listing feels before
                publishing.
              </p>
            </div>

            <button
              type="button"
              className="rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium text-white"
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
