const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const API_PATHS = {
  BASE_URL: API_BASE_URL,

  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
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
};

export default API_PATHS;
