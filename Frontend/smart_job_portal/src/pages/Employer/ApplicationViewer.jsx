import React, { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  Bell,
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Eye,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Search,
  Send,
  UserRound,
  XCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import Header from "../LandingPage/components/Header";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { getErrorMessage } from "../../utils/helper";

const statusStyles = {
  Applied: "border-cyan-400/20 bg-cyan-500/10 text-cyan-200",
  "In Review": "border-blue-400/20 bg-blue-500/10 text-blue-200",
  Interview: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200",
  Rejected: "border-red-400/20 bg-red-500/10 text-red-200",
  Accepted: "border-violet-400/20 bg-violet-500/10 text-violet-200",
};

const formatDate = (date) => {
  if (!date) return "Not scheduled";

  return new Date(date).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

const getInitials = (name = "") => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "JS";

  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};

const getResumeUrl = (resume = "") => {
  if (!resume) return "";
  if (resume.startsWith("http")) return resume;
  return `${API_PATHS.BASE_URL}${resume.startsWith("/") ? "" : "/"}${resume}`;
};

const ApplicationViewer = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [interviewDate, setInterviewDate] = useState("");
  const [interviewMessage, setInterviewMessage] = useState(
    "We reviewed your profile and would like to speak with you about this role.",
  );
  const [rejectionReason, setRejectionReason] = useState(
    "Thanks for applying. We decided to move forward with other candidates for this role.",
  );
  const [conversation, setConversation] = useState(null);
  const [chatMessage, setChatMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(
        API_PATHS.APPLICATIONS.GET_EMPLOYER_APPLICATIONS,
      );
      const data = res?.data?.applications || [];
      setApplications(data);
      setSelectedApplication((current) => current || data[0] || null);
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to load applications"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  useEffect(() => {
    const fetchConversation = async () => {
      if (!selectedApplication?._id) {
        setConversation(null);
        return;
      }

      try {
        const res = await axiosInstance.get(
          API_PATHS.CHATS.GET_EMPLOYER_APPLICATION_CHAT(
            selectedApplication._id,
          ),
        );
        setConversation(res.data?.conversation || null);
      } catch (error) {
        setConversation(null);
      }
    };

    fetchConversation();
  }, [selectedApplication?._id]);

  const stats = useMemo(() => {
    const unread = applications.filter((item) => item.employerUnread).length;
    const interviews = applications.filter(
      (item) => item.status === "Interview",
    ).length;
    const rejected = applications.filter(
      (item) => item.status === "Rejected",
    ).length;

    return {
      total: applications.length,
      unread,
      interviews,
      rejected,
    };
  }, [applications]);

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const applicant = application.applicant || {};
      const job = application.job || {};
      const searchText = search.toLowerCase();

      const matchesSearch =
        !searchText ||
        applicant.name?.toLowerCase().includes(searchText) ||
        applicant.email?.toLowerCase().includes(searchText) ||
        job.title?.toLowerCase().includes(searchText) ||
        job.company?.toLowerCase().includes(searchText);

      const matchesFilter =
        filter === "all" ||
        (filter === "unread" && application.employerUnread) ||
        application.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [applications, filter, search]);

  const replaceApplication = (updatedApplication) => {
    setApplications((prev) =>
      prev.map((item) =>
        item._id === updatedApplication._id ? updatedApplication : item,
      ),
    );
    setSelectedApplication(updatedApplication);
  };

  const selectApplication = async (application) => {
    setSelectedApplication(application);

    if (!application.employerUnread) return;

    try {
      const res = await axiosInstance.patch(
        API_PATHS.APPLICATIONS.MARK_READ(application._id),
      );
      replaceApplication(res.data.application);
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to mark notification read"));
    }
  };

  const updateStatus = async (status) => {
    if (!selectedApplication) return;

    try {
      setActionLoading(status);
      const payload = { status };

      if (status === "Interview") {
        payload.interviewDate = interviewDate || null;
        payload.interviewMessage = interviewMessage;
      }

      if (status === "Rejected") {
        payload.rejectionReason = rejectionReason;
      }

      const res = await axiosInstance.patch(
        API_PATHS.APPLICATIONS.UPDATE_STATUS(selectedApplication._id),
        payload,
      );

      replaceApplication(res.data.application);
      toast.success(res.data.message || "Application updated");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to update candidate"));
    } finally {
      setActionLoading("");
    }
  };

  const sendChatMessage = async (event) => {
    event.preventDefault();

    if (!conversation?._id) return;

    const message = chatMessage.trim();
    if (!message) return;

    try {
      setChatLoading(true);
      const res = await axiosInstance.post(
        API_PATHS.CHATS.SEND_MESSAGE(conversation._id),
        { message },
      );
      setConversation(res.data?.conversation || null);
      setChatMessage("");
      toast.success(res.data?.message || "Message sent");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to send message"));
    } finally {
      setChatLoading(false);
    }
  };

  const selectedApplicant = selectedApplication?.applicant || {};
  const selectedJob = selectedApplication?.job || {};

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <main className="relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#020617_0%,#101828_48%,#111827_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <section className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 md:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1.5 text-sm font-semibold text-cyan-200">
                  <Bell className="h-4 w-4" />
                  Employer notifications
                </p>
                <h1 className="mt-5 text-3xl font-black md:text-5xl">
                  Candidate applications
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                  Review who applied, inspect their profile, and move each
                  candidate to interview or rejection from one place.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Total", stats.total],
                  ["Unread", stats.unread],
                  ["Interviews", stats.interviews],
                  ["Rejected", stats.rejected],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3"
                  >
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="mt-1 text-2xl font-black">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
            <section className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
              <div className="relative mb-4">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search candidate or job..."
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-400/50"
                />
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                {["all", "unread", "Applied", "Interview", "Rejected"].map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => setFilter(item)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                        filter === item
                          ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                          : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {item === "all" ? "All" : item}
                    </button>
                  ),
                )}
              </div>

              {loading ? (
                <div className="flex min-h-[360px] items-center justify-center text-slate-300">
                  <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                  Loading applications...
                </div>
              ) : filteredApplications.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-950/30 p-8 text-center">
                  <Bell className="mx-auto h-8 w-8 text-slate-500" />
                  <h2 className="mt-4 text-xl font-bold">No applications yet</h2>
                  <p className="mt-2 text-sm text-slate-400">
                    New candidate applications will appear here.
                  </p>
                </div>
              ) : (
                <div className="max-h-[720px] space-y-3 overflow-y-auto pr-1">
                  {filteredApplications.map((application) => {
                    const applicant = application.applicant || {};
                    const job = application.job || {};
                    const isSelected =
                      selectedApplication?._id === application._id;

                    return (
                      <button
                        key={application._id}
                        onClick={() => selectApplication(application)}
                        className={`w-full rounded-2xl border p-4 text-left transition ${
                          isSelected
                            ? "border-cyan-400/50 bg-cyan-500/10"
                            : "border-white/10 bg-slate-950/35 hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 font-black">
                            {applicant.avatar ? (
                              <img
                                src={applicant.avatar}
                                alt={applicant.name || "Applicant"}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              getInitials(applicant.name)
                            )}
                            {application.employerUnread && (
                              <span className="absolute right-0 top-0 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="truncate font-bold">
                                  {applicant.name || "Applicant"}
                                </p>
                                <p className="truncate text-sm text-slate-400">
                                  {job.title || "Job role"}
                                </p>
                              </div>
                              <span
                                className={`shrink-0 rounded-full border px-2 py-1 text-[11px] font-semibold ${
                                  statusStyles[application.status] ||
                                  statusStyles.Applied
                                }`}
                              >
                                {application.status}
                              </span>
                            </div>

                            <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                              <Clock3 className="h-3.5 w-3.5" />
                              Applied {formatDate(application.createdAt)}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 md:p-6">
              {!selectedApplication ? (
                <div className="flex min-h-[520px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-slate-950/25 p-8 text-center">
                  <div>
                    <UserRound className="mx-auto h-10 w-10 text-slate-500" />
                    <h2 className="mt-4 text-2xl font-bold">
                      Select an application
                    </h2>
                    <p className="mt-2 text-slate-400">
                      Candidate details and actions will appear here.
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex flex-col gap-5 border-b border-white/10 pb-6 md:flex-row md:items-start md:justify-between">
                    <div className="flex gap-4">
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-xl font-black">
                        {selectedApplicant.avatar ? (
                          <img
                            src={selectedApplicant.avatar}
                            alt={selectedApplicant.name || "Applicant"}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          getInitials(selectedApplicant.name)
                        )}
                      </div>

                      <div>
                        <h2 className="text-3xl font-black">
                          {selectedApplicant.name || "Applicant"}
                        </h2>
                        <div className="mt-3 space-y-2 text-sm text-slate-300">
                          <p className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-cyan-300" />
                            {selectedApplicant.email || "Email not available"}
                          </p>
                          <p className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-cyan-300" />
                            {selectedApplicant.location || "Location not added"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1.5 text-sm font-bold ${
                        statusStyles[selectedApplication.status] ||
                        statusStyles.Applied
                      }`}
                    >
                      {selectedApplication.status}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-5">
                      <p className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
                        <BriefcaseBusiness className="h-4 w-4" />
                        Applied job
                      </p>
                      <h3 className="mt-3 text-xl font-black">
                        {selectedJob.title || "Job role"}
                      </h3>
                      <p className="mt-2 text-sm text-slate-400">
                        {selectedJob.company || "Company"} ·{" "}
                        {selectedJob.location || "Location"} ·{" "}
                        {selectedJob.jobType || "Job type"}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-5">
                      <p className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
                        <BadgeCheck className="h-4 w-4" />
                        Candidate profile
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-300">
                        {selectedApplicant.bio ||
                          "No bio added yet. Review the resume and profile information available."}
                      </p>
                      {selectedApplication.resume && (
                        <a
                          href={getResumeUrl(selectedApplication.resume)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15"
                        >
                          <Eye className="h-4 w-4" />
                          View resume
                        </a>
                      )}
                    </div>
                  </div>

                  {selectedApplication.interviewMessage && (
                    <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-5">
                      <p className="flex items-center gap-2 font-semibold text-emerald-200">
                        <CalendarClock className="h-4 w-4" />
                        Interview note
                      </p>
                      <p className="mt-2 text-sm text-emerald-50">
                        {selectedApplication.interviewMessage}
                      </p>
                      <p className="mt-2 text-sm text-emerald-200">
                        {formatDate(selectedApplication.interviewDate)}
                      </p>
                    </div>
                  )}

                  {selectedApplication.rejectionReason && (
                    <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-500/10 p-5">
                      <p className="font-semibold text-red-200">
                        Rejection note
                      </p>
                      <p className="mt-2 text-sm text-red-50">
                        {selectedApplication.rejectionReason}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/35 p-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
                          <MessageSquare className="h-4 w-4" />
                          Candidate chat
                        </p>
                        <h3 className="mt-2 text-xl font-black">
                          Message {selectedApplicant.name || "candidate"}
                        </h3>
                      </div>
                      {conversation?.unreadForEmployer && (
                        <span className="w-fit rounded-full bg-emerald-400 px-3 py-1 text-xs font-black text-slate-950">
                          New message
                        </span>
                      )}
                    </div>

                    <div className="mt-4 max-h-72 space-y-3 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                      {conversation?.messages?.length > 0 ? (
                        conversation.messages.map((message) => {
                          const senderId =
                            message.sender?._id || message.sender || "";
                          const employerId =
                            conversation.employer?._id || conversation.employer || "";
                          const mine =
                            senderId.toString() === employerId.toString();

                          return (
                            <div
                              key={message._id || message.createdAt}
                              className={`flex ${mine ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                                  mine
                                    ? "bg-cyan-400 text-slate-950"
                                    : "bg-white/10 text-slate-100"
                                }`}
                              >
                                <p>{message.text}</p>
                                <p
                                  className={`mt-1 text-[11px] ${
                                    mine ? "text-slate-700" : "text-slate-400"
                                  }`}
                                >
                                  {message.sender?.name || "User"}
                                </p>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="py-8 text-center text-sm text-slate-400">
                          No messages yet. Start the conversation with this
                          candidate.
                        </div>
                      )}
                    </div>

                    <form onSubmit={sendChatMessage} className="mt-4">
                      <textarea
                        value={chatMessage}
                        onChange={(event) => setChatMessage(event.target.value)}
                        rows={3}
                        maxLength={1000}
                        placeholder="Write a reply about the role or next steps..."
                        className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none focus:border-cyan-400/50"
                      />
                      <button
                        type="submit"
                        disabled={chatLoading || !chatMessage.trim()}
                        className="mt-3 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {chatLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                        Send reply
                      </button>
                    </form>
                  </div>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/35 p-5">
                    <h3 className="text-xl font-black">Employer actions</h3>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="text-sm font-semibold text-slate-300">
                          Interview date
                        </label>
                        <input
                          type="datetime-local"
                          value={interviewDate}
                          onChange={(event) =>
                            setInterviewDate(event.target.value)
                          }
                          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none focus:border-cyan-400/50"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-slate-300">
                          Rejection reason
                        </label>
                        <input
                          value={rejectionReason}
                          onChange={(event) =>
                            setRejectionReason(event.target.value)
                          }
                          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none focus:border-cyan-400/50"
                        />
                      </div>
                    </div>

                    <label className="mt-4 block text-sm font-semibold text-slate-300">
                      Interview message
                    </label>
                    <textarea
                      value={interviewMessage}
                      onChange={(event) =>
                        setInterviewMessage(event.target.value)
                      }
                      rows={3}
                      className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none focus:border-cyan-400/50"
                    />

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        onClick={() => updateStatus("In Review")}
                        disabled={Boolean(actionLoading)}
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-3 text-sm font-bold text-blue-100 transition hover:bg-blue-500/15 disabled:opacity-60"
                      >
                        <Eye className="h-4 w-4" />
                        Review
                      </button>
                      <button
                        onClick={() => updateStatus("Interview")}
                        disabled={Boolean(actionLoading)}
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-emerald-300 disabled:opacity-60"
                      >
                        {actionLoading === "Interview" ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <MessageSquare className="h-4 w-4" />
                        )}
                        Call for interview
                      </button>
                      <button
                        onClick={() => updateStatus("Rejected")}
                        disabled={Boolean(actionLoading)}
                        className="inline-flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm font-bold text-red-100 transition hover:bg-red-500/15 disabled:opacity-60"
                      >
                        {actionLoading === "Rejected" ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                        Reject candidate
                      </button>
                      <button
                        onClick={() => updateStatus("Accepted")}
                        disabled={Boolean(actionLoading)}
                        className="inline-flex items-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/10 px-4 py-3 text-sm font-bold text-violet-100 transition hover:bg-violet-500/15 disabled:opacity-60"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Mark accepted
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ApplicationViewer;
