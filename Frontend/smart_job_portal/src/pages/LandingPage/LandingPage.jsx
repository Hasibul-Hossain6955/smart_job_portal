import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustedCompanies from "./components/TrustedCompanies";
import FeaturedJobs from "./components/FeaturedJobs";
import Features from "./components/Features";
import Analytics from "./components/Analytics";
import Footer from "./components/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-main)] transition-colors duration-300">
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <TrustedCompanies />
        <FeaturedJobs />
        <Features />
        <Analytics />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
