export const getErrorMessage = (error, fallback = "Something went wrong") => {
  return error?.response?.data?.message || error?.message || fallback;
};

export const getDashboardRouteByRole = (role) => {
  if (role === "employer") return "/employer-dashboard";
  return "/profile";
};

export const isEmployer = (user) => user?.role === "employer";
export const isJobSeeker = (user) => user?.role === "jobseeker";
