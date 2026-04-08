import React from "react";
import { employerFeatures, jobSeekerFeatures } from "../../../utils/data";

const Features = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.18),transparent_30%),linear-gradient(to_bottom,#020617,#0f172a,#020617)]" />

      <div className="absolute -top-24 left-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Top heading */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm font-medium text-indigo-300 backdrop-blur-md">
            Powerful features for modern hiring
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Succeed
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Whether you're searching for your dream role or hiring top talent,
            our platform gives you elegant tools, smart workflows, and a fast,
            modern experience.
          </p>
        </div>

        {/* Job Seekers */}
        <div className="relative mb-24">
          <div className="mb-10 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
            <h3 className="shrink-0 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-5 py-2 text-xl font-semibold text-indigo-300 backdrop-blur-md">
              For Job Seekers
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {jobSeekerFeatures.map((feature, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-indigo-400/40 hover:bg-white/10"
              >
                {/* hover glow */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute -left-10 top-0 h-32 w-32 rounded-full bg-indigo-500/20 blur-2xl" />
                  <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-fuchsia-500/20 blur-2xl" />
                </div>

                <div className="relative z-10">
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 text-indigo-300 shadow-lg shadow-indigo-500/10 transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <feature.icon className="h-7 w-7" />
                  </div>

                  <h4 className="mb-3 text-xl font-bold text-white transition duration-300 group-hover:text-indigo-300">
                    {feature.title}
                  </h4>

                  <p className="text-sm leading-7 text-slate-300">
                    {feature.description}
                  </p>

                  <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400 transition-all duration-500 group-hover:w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Employers */}
        <div className="relative">
          <div className="mb-10 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-500/50 to-transparent" />
            <h3 className="shrink-0 rounded-full border border-pink-400/20 bg-pink-500/10 px-5 py-2 text-xl font-semibold text-pink-300 backdrop-blur-md">
              For Employers
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-500/50 to-transparent" />
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {employerFeatures.map((feature, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-pink-400/40 hover:bg-white/10"
              >
                {/* hover glow */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute -left-10 top-0 h-32 w-32 rounded-full bg-pink-500/20 blur-2xl" />
                  <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-rose-500/20 blur-2xl" />
                </div>

                <div className="relative z-10">
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-400/20 bg-gradient-to-br from-pink-500/20 to-rose-500/20 text-pink-300 shadow-lg shadow-pink-500/10 transition duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <feature.icon className="h-7 w-7" />
                  </div>

                  <h4 className="mb-3 text-xl font-bold text-white transition duration-300 group-hover:text-pink-300">
                    {feature.title}
                  </h4>

                  <p className="text-sm leading-7 text-slate-300">
                    {feature.description}
                  </p>

                  <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 transition-all duration-500 group-hover:w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
