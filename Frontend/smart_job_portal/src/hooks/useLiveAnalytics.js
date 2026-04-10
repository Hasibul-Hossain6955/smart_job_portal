import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPath";

const defaultSummary = {
  totalUsers: 0,
  activeCandidates: 0,
  activeEmployers: 0,
  totalJobs: 0,
  openPositions: 0,
  remoteJobs: 0,
  totalApplications: 0,
  successfulHires: 0,
  interviewsScheduled: 0,
  matchRate: 0,
  refreshedAt: "",
};

const useLiveAnalytics = (refreshMs = 30000) => {
  const [summary, setSummary] = useState(defaultSummary);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchSummary = async (showLoader = false) => {
      if (showLoader && isMounted) {
        setLoading(true);
      }

      try {
        const res = await axiosInstance.get(API_PATHS.ANALYTICS.SUMMARY);

        if (isMounted) {
          setSummary(res.data?.summary || defaultSummary);
        }
      } catch (error) {
        if (isMounted) {
          setSummary((prev) => prev);
        }
      } finally {
        if (showLoader && isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSummary(true);

    const intervalId = window.setInterval(() => {
      fetchSummary(false);
    }, refreshMs);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, [refreshMs]);

  return { summary, loading };
};

export default useLiveAnalytics;
