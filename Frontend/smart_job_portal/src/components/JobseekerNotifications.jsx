import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Briefcase, CheckCircle2, Clock3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPath";
import { getErrorMessage } from "../utils/helper";

const statusTone = {
  "In Review": "text-blue-500 dark:text-blue-300",
  Interview: "text-emerald-500 dark:text-emerald-300",
  Rejected: "text-red-500 dark:text-red-300",
  Accepted: "text-violet-500 dark:text-violet-300",
};

const formatDate = (date) => {
  if (!date) return "Recently";

  return new Date(date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
};

const JobseekerNotifications = ({ compact = false }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.applicantUnread).length,
    [notifications],
  );

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axiosInstance.get(
          API_PATHS.APPLICATIONS.GET_JOBSEEKER_NOTIFICATIONS,
        );
        setNotifications(res.data?.notifications || []);
      } catch (error) {
        setNotifications([]);
      }
    };

    fetchNotifications();
  }, []);

  const openNotification = async (notification) => {
    setOpen(false);

    if (notification.applicantUnread) {
      try {
        const res = await axiosInstance.patch(
          API_PATHS.APPLICATIONS.MARK_JOBSEEKER_NOTIFICATION_READ(
            notification._id,
          ),
        );
        const updated = res.data?.notification;
        if (updated) {
          setNotifications((prev) =>
            prev.map((item) => (item._id === updated._id ? updated : item)),
          );
        }
      } catch (error) {
        toast.error(getErrorMessage(error, "Failed to update notification"));
      }
    }

    navigate(`/profile?application=${notification._id}`);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className={`relative flex items-center justify-center border bg-white shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900 ${
          compact ? "h-10 w-10 rounded-xl" : "h-11 w-11 rounded-full"
        }`}
        aria-label="Job application notifications"
      >
        <Bell className="h-5 w-5 text-gray-700 dark:text-gray-200" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 rounded-full bg-emerald-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-3 w-80 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-800">
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                Application updates
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Employer decisions on your applications
              </p>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {notifications.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <Briefcase className="mx-auto h-8 w-8 text-gray-400" />
                  <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
                    No updates yet
                  </p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    Interview, accept, or reject updates will appear here.
                  </p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <button
                    key={notification._id}
                    onClick={() => openNotification(notification)}
                    className="flex w-full gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                      {notification.applicantUnread ? (
                        <Bell className="h-4 w-4" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-3">
                        <span
                          className={`text-sm font-bold ${
                            statusTone[notification.status] ||
                            "text-gray-900 dark:text-white"
                          }`}
                        >
                          {notification.status}
                        </span>
                        <span className="flex shrink-0 items-center gap-1 text-[11px] text-gray-400">
                          <Clock3 className="h-3 w-3" />
                          {formatDate(
                            notification.reviewedAt || notification.updatedAt,
                          )}
                        </span>
                      </span>
                      <span className="mt-1 block truncate text-sm text-gray-700 dark:text-gray-200">
                        {notification.job?.title || "Job application"}
                      </span>
                      <span className="mt-1 line-clamp-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                        {notification.interviewMessage ||
                          notification.rejectionReason ||
                          "Your application status was updated by the employer."}
                      </span>
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default JobseekerNotifications;
