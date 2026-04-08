import React from "react";

const companies = ["Google", "Microsoft", "Amazon", "TCS", "Infosys", "Adobe"];

const TrustedCompanies = () => {
  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-white/60 bg-white/65 px-6 py-8 shadow-lg shadow-slate-200/30 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Trusted by growing teams and global brands
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {companies.map((company) => (
              <div
                key={company}
                className="flex h-16 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;
