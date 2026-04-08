import axiosInstance from "./axiosInstance";
import { API_PATHS } from "./apiPath";

const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await axiosInstance.post(API_PATHS.AUTH.UPLOAD, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data.fileUrl;
};

export default uploadImage;
