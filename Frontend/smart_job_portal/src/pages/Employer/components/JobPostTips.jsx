import React from "react";
import { BadgeCheck, Lightbulb, Sparkles, TrendingUp } from "lucide-react";

const tips = [
  {
    icon: TrendingUp,
    iconClass: "text-cyan-300",
    title: "Add salary range",
    text: "Transparent pay information improves trust and often increases qualified applications.",
  },
  {
    icon: Lightbulb,
    iconClass: "text-fuchsia-300",
    title: "Be specific",
    text: "Clear responsibilities and measurable expectations help attract stronger candidates.",
  },
  {
    icon: BadgeCheck,
    iconClass: "text-emerald-300",
    title: "Highlight flexibility",
    text: "Mention remote, hybrid, learning support, or growth opportunities whenever possible.",
  },
  {
    icon: Sparkles,
    iconClass: "text-amber-300",
    title: "Keep it readable",
    text: "Short paragraphs and bullet-style requirements make your listing easier to scan.",
  },
];

const JobPostTips = () => {
  return (
    <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Tips for Better Posting
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Small improvements can make your role more attractive.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
          Employer Guide
        </div>
      </div>

      <div className="space-y-4">
        {tips.map((tip, index) => {
          const Icon = tip.icon;

          return (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-slate-900/40 p-4 transition-all hover:border-white/20 hover:bg-slate-900/60"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <Icon className={`h-5 w-5 ${tip.iconClass}`} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    {tip.title}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-slate-400">
                    {tip.text}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default JobPostTips;
