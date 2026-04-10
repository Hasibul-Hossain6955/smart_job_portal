import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const handleGoTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-200/70 bg-slate-50 text-slate-900 dark:border-white/10 dark:bg-slate-950 dark:text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-100 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
      <div className="absolute -top-20 left-10 h-60 w-60 rounded-full bg-indigo-500/8 blur-3xl dark:bg-indigo-500/10" />
      <div className="absolute bottom-0 right-10 h-60 w-60 rounded-full bg-pink-500/8 blur-3xl dark:bg-pink-500/10" />
      <div className="absolute left-1/3 top-1/2 h-44 w-44 rounded-full bg-cyan-500/8 blur-3xl dark:bg-cyan-500/10" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-[28px] border border-slate-200/70 bg-white/80 p-8 shadow-2xl shadow-slate-200/50 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-none md:p-10">
          <div className="mb-10 grid gap-6 rounded-[24px] border border-slate-200/70 bg-gradient-to-r from-indigo-500/10 via-white to-pink-500/10 p-6 dark:border-white/10 dark:via-white/5 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
                Stay connected
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Ready for your next opportunity?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                Join thousands of professionals and companies building better
                careers and smarter hiring experiences on JobPortal.
              </p>
            </div>

            <form className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 transition focus:border-indigo-400/40 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-pink-500/20 text-lg font-bold text-white shadow-lg shadow-indigo-500/10">
                  JP
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight">
                  <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
                    JobPortal
                  </span>
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
                Connecting talented professionals with innovative companies.
                Discover jobs, hire top talent, and grow with a modern platform
                designed for the future of work.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/find-jobs"
                  onClick={handleGoTop}
                  className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-5 py-2.5 text-sm font-medium text-indigo-300 transition duration-300 hover:bg-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/10"
                >
                  Explore Jobs
                </Link>

                <Link
                  to="/post-job"
                  onClick={handleGoTop}
                  className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-300 transition duration-300 hover:bg-white/10"
                >
                  Post a Job
                </Link>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <Link
                    to="/"
                    onClick={handleGoTop}
                    className="transition hover:pl-1 hover:text-indigo-300"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/find-jobs"
                    onClick={handleGoTop}
                    className="transition hover:pl-1 hover:text-indigo-300"
                  >
                    Find Jobs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/post-job"
                    onClick={handleGoTop}
                    className="transition hover:pl-1 hover:text-indigo-300"
                  >
                    Post a Job
                  </Link>
                </li>
                <li>
                  <Link
                    to="/company-profile"
                    onClick={handleGoTop}
                    className="transition hover:pl-1 hover:text-indigo-300"
                  >
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">Company</h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <Link
                    to="/about"
                    onClick={handleGoTop}
                    className="transition hover:pl-1 hover:text-pink-300"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact-us"
                    onClick={handleGoTop}
                    className="transition hover:pl-1 hover:text-pink-300"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition hover:pl-1 hover:text-pink-300"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition hover:pl-1 hover:text-pink-300"
                  >
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-sm text-slate-400">
                &copy; {new Date().getFullYear()} JobPortal. All rights reserved.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Crafted for your next big opportunity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-indigo-300"
              >
                GitHub
              </a>
              <a
                href="#"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-blue-300"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-cyan-300"
              >
                Website
              </a>
              <Link
                to="/contact-us"
                onClick={handleGoTop}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-pink-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
