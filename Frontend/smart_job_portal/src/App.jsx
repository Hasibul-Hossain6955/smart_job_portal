import React, { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";

import ProtectedRoute from "./routes/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

const LandingPage = lazy(() => import("./pages/LandingPage/LandingPage"));
const AboutUs = lazy(() => import("./pages/About/AboutUs"));
const ContactUs = lazy(() => import("./pages/Contact/ContactUs"));
const SignUp = lazy(() => import("./pages/Auth/SignUp"));
const Login = lazy(() => import("./pages/Auth/Login"));

const JobSeekerDashboard = lazy(
  () => import("./pages/JobSeeker/JobSeekerDashboard"),
);
const JobDetails = lazy(() => import("./pages/JobSeeker/JobDetails"));
const SavedJobs = lazy(() => import("./pages/JobSeeker/SavedJobs"));
const UserProfile = lazy(() => import("./pages/JobSeeker/UserProfile"));
const EditUserProfile = lazy(() => import("./pages/JobSeeker/EditUserProfile"));

const JobPostingForm = lazy(() => import("./pages/Employer/JobPostingForm"));
const ManageJobs = lazy(() => import("./pages/Employer/ManageJobs"));
const ApplicationViewer = lazy(
  () => import("./pages/Employer/ApplicationViewer"),
);
const EmployerProfilePage = lazy(
  () => import("./pages/Employer/EmployerProfilePage"),
);
const EditProfileDetails = lazy(
  () => import("./pages/Employer/EditProfileDetails"),
);

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-[var(--background)] text-[var(--foreground)]">
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 shadow-lg backdrop-blur-xl dark:bg-white/5">
      <div className="h-3 w-3 animate-pulse rounded-full bg-blue-500" />
      <div className="h-3 w-3 animate-pulse rounded-full bg-violet-500 [animation-delay:150ms]" />
      <div className="h-3 w-3 animate-pulse rounded-full bg-cyan-400 [animation-delay:300ms]" />
      <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-300">
        Loading...
      </span>
    </div>
  </div>
);

const ProfileRoute = () => {
  const { user } = useAuth();

  if (user?.role === "employer") {
    return <Navigate to="/company-profile" replace />;
  }

  return <UserProfile />;
};

const EditProfileRoute = () => {
  const { user } = useAuth();

  if (user?.role === "employer") {
    return <Navigate to="/edit-employer-profile" replace />;
  }

  return <EditUserProfile />;
};

const App = () => {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    document.documentElement.classList.toggle(
      "dark",
      savedTheme ? savedTheme === "dark" : prefersDark,
    );
  }, []);

  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />

          <Route path="/find-jobs" element={<JobSeekerDashboard />} />
          <Route path="/job/:jobId" element={<JobDetails />} />

          <Route element={<ProtectedRoute requiredRole="jobseeker" />}>
            <Route path="/saved-jobs" element={<SavedJobs />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfileRoute />} />
            <Route path="/edit-profile" element={<EditProfileRoute />} />
          </Route>

          <Route element={<ProtectedRoute requiredRole="employer" />}>
            <Route
              path="/employer-dashboard"
              element={<Navigate to="/company-profile" replace />}
            />
            <Route path="/post-job" element={<JobPostingForm />} />
            <Route path="/manage-jobs" element={<ManageJobs />} />
            <Route path="/applicants" element={<ApplicationViewer />} />
            <Route path="/company-profile" element={<EmployerProfilePage />} />
            <Route
              path="/edit-employer-profile"
              element={<EditProfileDetails />}
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            fontSize: "13px",
            borderRadius: "16px",
            border: "1px solid var(--border-soft)",
            backdropFilter: "blur(14px)",
            background: "var(--surface-1)",
            color: "var(--text-main)",
            boxShadow: "var(--shadow-soft)",
          },
        }}
      />
    </Router>
  );
};

export default App;
