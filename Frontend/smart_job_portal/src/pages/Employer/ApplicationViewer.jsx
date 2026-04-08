import React from "react";
import Header from "../LandingPage/components/Header";

const ApplicationViewer = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h1 className="text-3xl font-bold">Application Viewer</h1>
          <p className="mt-3 text-slate-400">
            This page will show job applications submitted to employer-posted
            jobs.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApplicationViewer;
