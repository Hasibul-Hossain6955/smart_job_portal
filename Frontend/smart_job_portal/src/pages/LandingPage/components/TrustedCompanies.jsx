import React from "react";
import { motion } from "framer-motion";
import { Building2, Clock3, ShieldCheck, Sparkles } from "lucide-react";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Adobe",
  "TCS",
  "Infosys",
  "Netflix",
  "Shopify",
];

const trustNotes = [
  "Faster discovery",
  "Cleaner applications",
  "Live employer updates",
  "Remote-ready hiring",
];

const TrustedCompanies = () => {
  return (
    <section className="pb-8 pt-2 sm:pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-white/60 bg-white/70 p-6 shadow-lg shadow-slate-200/30 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Trusted by growing teams
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Built for modern hiring on both sides
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Employers get cleaner pipelines and candidates get a clearer path
              from discovery to interview.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {trustNotes.map((note) => (
                <span
                  key={note}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-white/60 bg-white/70 p-6 shadow-lg shadow-slate-200/30 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Trusted brands and growing companies
            </p>

            <div className="mt-6 overflow-hidden">
              <motion.div
                initial={{ x: 0 }}
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="flex w-[200%] gap-4"
              >
                {[...companies, ...companies].map((company, index) => (
                  <div
                    key={`${company}-${index}`}
                    className="flex h-20 min-w-[180px] items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-base font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
                  >
                    {company}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/60 bg-white/70 p-6 shadow-lg shadow-slate-200/30 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Live activity
            </p>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Why the homepage feels active
            </h3>

            <div className="mt-6 space-y-3">
              {[
                {
                  icon: Sparkles,
                  title: "Dynamic spotlight",
                  text: "The hero rotates through live opportunities automatically.",
                },
                {
                  icon: Building2,
                  title: "Live jobs",
                  text: "Featured roles come from the database instead of static cards.",
                },
                {
                  icon: Clock3,
                  title: "Fast scanning",
                  text: "Search, chips, and spotlight cards reduce visual friction.",
                },
                {
                  icon: ShieldCheck,
                  title: "Professional trust",
                  text: "Clear structure and motion make the page feel product-grade.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;
