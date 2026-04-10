import React from "react";
import Header from "../LandingPage/components/Header";
import Footer from "../LandingPage/components/Footer";
import TeamIdentitySection from "../../components/TeamIdentitySection";

const ContactUs = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 py-20 text-slate-900 dark:bg-slate-950 dark:text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-[30px] border border-slate-200/70 bg-white/85 p-8 shadow-2xl shadow-slate-200/50 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-none md:p-12">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Contact Us
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                Meet the people behind JobPortal
              </h1>
              <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
                Reach out to our team and get to know the four people shaping
                the platform experience.
              </p>
            </div>

            <TeamIdentitySection
              eyebrow="Our Identity"
              title="Four people, one hiring platform"
              description="These are the core people currently presented on the platform contact page."
            />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ContactUs;
