const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const API_PATHS = {
  BASE_URL: API_BASE_URL,

  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    GOOGLE: "/api/auth/google",
    ME: "/api/auth/me",
    UPLOAD: "/api/auth/upload",
    UPDATE_PROFILE: "/api/auth/update-profile",
  },

  USERS: {
    UPDATE_PASSWORD: "/api/users/update-password",
    DELETE_RESUME: "/api/users/resume",
    PUBLIC_PROFILE: (id) => `/api/users/${id}/public`,
  },

  JOBS: {
    CREATE: "/api/jobs",
    GET_ALL: "/api/jobs",
    GET_MY_JOBS: "/api/jobs/my-jobs",
    GET_BY_ID: (id) => `/api/jobs/${id}`,
    UPDATE: (id) => `/api/jobs/${id}`,
    DELETE: (id) => `/api/jobs/${id}`,
  },

  APPLICATIONS: {
    CREATE: "/api/applications",
    GET_STATUS: (jobId) => `/api/applications/job/${jobId}/status`,
    GET_MY_APPLICATIONS: "/api/applications/my-applications",
    GET_JOBSEEKER_NOTIFICATIONS: "/api/applications/jobseeker/notifications",
    MARK_JOBSEEKER_NOTIFICATION_READ: (applicationId) =>
      `/api/applications/jobseeker/notifications/${applicationId}/read`,
    GET_EMPLOYER_APPLICATIONS: "/api/applications/employer",
    MARK_READ: (applicationId) => `/api/applications/${applicationId}/read`,
    UPDATE_STATUS: (applicationId) =>
      `/api/applications/${applicationId}/status`,
  },

  CHATS: {
    START: "/api/chats/start",
    GET_JOB_CHAT: (jobId) => `/api/chats/job/${jobId}`,
    GET_EMPLOYER_APPLICATION_CHAT: (applicationId) =>
      `/api/chats/employer/application/${applicationId}`,
    SEND_MESSAGE: (conversationId) =>
      `/api/chats/${conversationId}/messages`,
  },

  SAVED_JOBS: {
    GET_ALL: "/api/saved-jobs",
    SAVE: "/api/saved-jobs",
    STATUS: (jobId) => `/api/saved-jobs/${jobId}/status`,
    DELETE: (jobId) => `/api/saved-jobs/${jobId}`,
  },

  ANALYTICS: {
    SUMMARY: "/api/analytics/summary",
  },
};

export default API_PATHS;
