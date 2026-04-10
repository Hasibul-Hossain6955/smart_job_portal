export const getErrorMessage = (error, fallback = "Something went wrong") => {
  return error?.response?.data?.message || error?.message || fallback;
};

export const getDashboardRouteByRole = (role) => {
  if (role === "employer") return "/company-profile";
  return "/profile";
};

export const getProfileRouteByRole = (role) => {
  if (role === "employer") return "/company-profile";
  return "/profile";
};

export const getEditProfileRouteByRole = (role) => {
  if (role === "employer") return "/edit-employer-profile";
  return "/edit-profile";
};

export const isEmployer = (user) => user?.role === "employer";
export const isJobSeeker = (user) => user?.role === "jobseeker";
