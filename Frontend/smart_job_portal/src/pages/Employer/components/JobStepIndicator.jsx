import React from "react";
import { Check } from "lucide-react";

const steps = ["Basic Info", "Role Details", "Description", "Review"];

const JobStepIndicator = ({ currentStep }) => {
  return (
    <div className="mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep === stepNumber;
        const isCompleted = currentStep > stepNumber;

        return (
          <div
            key={step}
            className={`group relative overflow-hidden rounded-3xl border p-4 transition-all duration-300 ${
              isActive
                ? "border-cyan-400/40 bg-cyan-500/10 shadow-[0_0_30px_rgba(34,211,238,0.08)]"
                : isCompleted
                  ? "border-fuchsia-400/20 bg-fuchsia-500/5"
                  : "border-slate-200/70 bg-white/85 dark:border-white/10 dark:bg-white/5"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />

            <div className="relative flex items-center gap-3">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-semibold transition-all ${
                  isCompleted
                    ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 text-white"
                    : isActive
                      ? "bg-cyan-400/15 text-cyan-700 ring-1 ring-cyan-400/20 dark:text-cyan-200"
                      : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                }`}
              >
                {isCompleted ? <Check className="h-4 w-4" /> : stepNumber}
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{step}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isCompleted
                    ? "Completed"
                    : isActive
                      ? "In progress"
                      : "Upcoming"}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default JobStepIndicator;
