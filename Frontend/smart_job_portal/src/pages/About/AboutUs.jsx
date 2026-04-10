import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Briefcase,
  Target,
  ShieldCheck,
  Rocket,
  Globe,
  Sparkles,
  ArrowRight,
  Mail,
  Radio,
  Clock3,
  Building2,
} from "lucide-react";
import Header from "../LandingPage/components/Header";
import Footer from "../LandingPage/components/Footer";
import TeamIdentitySection from "../../components/TeamIdentitySection";
import useLiveAnalytics from "../../hooks/useLiveAnalytics";

const values = [
  {
    icon: <Target className="h-6 w-6 text-indigo-600 dark:text-indigo-300" />,
    title: "Purpose-Driven Hiring",
    description:
      "We help people discover meaningful opportunities while enabling companies to hire talent that truly fits their mission.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-pink-600 dark:text-pink-300" />,
    title: "Trust & Transparency",
    description:
      "From job listings to employer interactions, we focus on clear communication, credibility, and secure user experiences.",
  },
  {
    icon: <Sparkles className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />,
    title: "Innovation First",
    description:
      "We build modern hiring tools that simplify recruiting, improve candidate experiences, and support smarter career growth.",
  },
];

const formatCompactNumber = (value) =>
  new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: value >= 1000 ? 1 : 0,
  }).format(value || 0);

const AboutUs = () => {
  const { summary } = useLiveAnalytics();

  const stats = [
    {
      icon: <Users className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />,
      number: formatCompactNumber(summary.activeCandidates),
      label: "Active Job Seekers",
    },
    {
      icon: <Briefcase className="h-6 w-6 text-pink-600 dark:text-pink-300" />,
      number: formatCompactNumber(summary.totalJobs),
      label: "Jobs Posted",
    },
    {
      icon: <Globe className="h-6 w-6 text-indigo-600 dark:text-indigo-300" />,
      number: formatCompactNumber(summary.activeEmployers),
      label: "Hiring Teams",
    },
    {
      icon: <Rocket className="h-6 w-6 text-emerald-600 dark:text-emerald-300" />,
      number: `${summary.matchRate || 0}%`,
      label: "Match Rate",
    },
  ];

  return (
    <>
      <Header />

      <section className="relative min-h-screen overflow-hidden bg-slate-50 py-20 text-slate-900 dark:bg-slate-950 dark:text-white">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-100 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
        <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-indigo-500/8 blur-3xl dark:bg-indigo-500/10" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-pink-500/8 blur-3xl dark:bg-pink-500/10" />
        <div className="absolute left-1/2 top-1/3 h-52 w-52 rounded-full bg-cyan-500/8 blur-3xl dark:bg-cyan-500/10" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-[30px] border border-slate-200/70 bg-white/80 p-8 shadow-2xl shadow-slate-200/50 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-none md:p-12">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <div className="mb-4 flex justify-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1.5 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                  <Radio className="h-4 w-4" />
                  Live platform story
                </span>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                Building the future of{" "}
                <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
                  hiring and careers
                </span>
              </h1>
              <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
                JobPortal connects ambitious professionals with forward-thinking
                companies. We are creating a smarter ecosystem where talent
                meets opportunity through technology, trust, and seamless user
                experience.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div className="rounded-[24px] border border-slate-200/70 bg-gradient-to-br from-indigo-500/10 via-white to-pink-500/10 p-7 dark:border-white/10 dark:via-white/5">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
                  Who We Are
                </p>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  More than a job board
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                  At JobPortal, we believe hiring should be fast, transparent,
                  and human-centered. Traditional hiring platforms often create
                  friction for both employers and candidates. We solve that by
                  offering a modern platform where companies can showcase roles
                  clearly, and professionals can explore opportunities that
                  match their skills and aspirations.
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                  Whether someone is searching for their first internship, next
                  full-time role, or top talent for their growing company,
                  JobPortal is designed to make that journey smoother, smarter,
                  and more meaningful.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/find-jobs"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:scale-[1.02]"
                  >
                    Explore Opportunities
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/contact-us"
                    className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition duration-300 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>

              <div className="rounded-[24px] border border-slate-200/70 bg-white/85 p-6 dark:border-white/10 dark:bg-white/5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-600 dark:text-pink-300">
                      Live snapshot
                    </p>
                    <h2 className="mt-2 text-2xl font-bold">
                      Real-time platform numbers
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300">
                    <Clock3 className="h-4 w-4" />
                    30s refresh
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {stats.map((item) => (
                    <div
                      key={item.label}
                      className="group rounded-[22px] border border-slate-200/70 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:bg-white dark:border-white/10 dark:bg-slate-950/35 dark:hover:border-white/20 dark:hover:bg-white/10"
                    >
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-white/10 dark:bg-slate-900/70">
                        {item.icon}
                      </div>
                      <h3 className="text-3xl font-extrabold">{item.number}</h3>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{item.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Building2 className="h-4 w-4" />
                  Last sync:{" "}
                  {summary.refreshedAt
                    ? new Date(summary.refreshedAt).toLocaleTimeString()
                    : "Waiting for live data"}
                </div>
              </div>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <div className="rounded-[24px] border border-slate-200/70 bg-white/85 p-7 transition duration-300 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">
                  Our Mission
                </p>
                <h3 className="text-2xl font-bold">
                  Empower every career move
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                  Our mission is to simplify job discovery and recruitment by
                  building a platform that is efficient, accessible, and
                  designed for real human goals. We help candidates grow and
                  employers hire with confidence.
                </p>
              </div>

              <div className="rounded-[24px] border border-slate-200/70 bg-white/85 p-7 transition duration-300 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-pink-600 dark:text-pink-300">
                  Our Vision
                </p>
                <h3 className="text-2xl font-bold">
                  A smarter world of work for everyone
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                  We envision a future where talent and opportunity connect
                  instantly through intelligent platforms, transparent hiring,
                  and better digital experiences for job seekers and
                  organizations.
                </p>
              </div>
            </div>

            <div className="mt-14">
              <TeamIdentitySection
                eyebrow="About Us"
                title="Our details"
                description="Meet the four people currently presented as the identity behind JobPortal."
                compact
              />
            </div>

            <div className="mt-14">
              <div className="mb-8 text-center">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
                  Core Values
                </p>
                <h3 className="text-2xl font-bold sm:text-3xl">
                  What drives us every day
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {values.map((value, index) => (
                  <div
                    key={index}
                    className="group rounded-[24px] border border-slate-200/70 bg-white/85 p-6 transition duration-300 hover:-translate-y-2 hover:border-indigo-400/20 hover:bg-gradient-to-br hover:from-indigo-500/10 hover:via-white hover:to-pink-500/10 dark:border-white/10 dark:bg-white/5 dark:hover:via-white/5"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900/70">
                      {value.icon}
                    </div>
                    <h4 className="text-xl font-semibold">{value.title}</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14 rounded-[26px] border border-slate-200/70 bg-gradient-to-r from-indigo-500/10 via-white to-pink-500/10 p-8 text-center dark:border-white/10 dark:via-white/5">
              <h3 className="text-2xl font-bold sm:text-3xl">
                Join us in reshaping the hiring experience
              </h3>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                Whether you are a job seeker aiming higher or a company
                searching for exceptional talent, JobPortal helps you move
                forward with confidence.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/find-jobs"
                  className="rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:scale-[1.03]"
                >
                  Get Started
                </Link>

                <a
                  href="mailto:hello@jobportal.com"
                  className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition duration-300 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  <Mail className="mr-2 inline h-4 w-4" />
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AboutUs;
