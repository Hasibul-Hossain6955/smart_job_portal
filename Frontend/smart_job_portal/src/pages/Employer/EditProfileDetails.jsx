import React, { useEffect, useMemo, useState } from "react";
import {
  Camera,
  Building2,
  MapPin,
  UserCircle2,
  FileText,
  Save,
  Loader2,
  Sparkles,
  Mail,
  ImagePlus,
} from "lucide-react";
import { motion } from "framer-motion";
import Header from "../LandingPage/components/Header";
import { useAuth } from "../../context/AuthContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import toast from "react-hot-toast";
import { getErrorMessage } from "../../utils/helper";
import { useNavigate } from "react-router-dom";

const EditProfileDetails = () => {
  const { user, fetchMe } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    companyDescription: "",
    location: "",
    bio: "",
    avatar: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData({
      name: user?.name || "",
      companyName: user?.companyName || "",
      companyDescription: user?.companyDescription || "",
      location: user?.location || "",
      bio: user?.bio || "",
      avatar: user?.avatar || "",
    });
  }, [user]);

  const completion = useMemo(() => {
    const values = [
      formData.name,
      formData.companyName,
      formData.companyDescription,
      formData.location,
      formData.bio,
    ];

    const filled = values.filter((item) => item.trim() !== "").length;
    return Math.round((filled / values.length) * 100);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFile(file);

    const previewUrl = URL.createObjectURL(file);

    setFormData((prev) => ({
      ...prev,
      avatar: previewUrl,
    }));
  };

  const uploadImage = async () => {
    if (!imageFile) return formData.avatar;

    const imageData = new FormData();
    imageData.append("file", imageFile);

    const res = await axiosInstance.post(API_PATHS.AUTH.UPLOAD, imageData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (!res?.data?.fileUrl) {
      throw new Error("Image upload failed");
    }

    return res.data.fileUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      let finalAvatar = formData.avatar;

      if (imageFile) {
        finalAvatar = await uploadImage();
      }

      const payload = {
        name: formData.name,
        avatar: finalAvatar,
        companyName: formData.companyName,
        companyDescription: formData.companyDescription,
        companyLogo: finalAvatar,
        location: formData.location,
        bio: formData.bio,
      };

      const res = await axiosInstance.put(
        API_PATHS.AUTH.UPDATE_PROFILE,
        payload,
      );

      if (!res?.data) {
        throw new Error("Profile update failed");
      }

      await fetchMe();

      toast.success("Profile updated successfully");
      navigate("/employer-dashboard");
    } catch (error) {
      console.error("PROFILE UPDATE ERROR:", error);
      toast.error(getErrorMessage(error, "Failed to update profile"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute top-1/3 -right-10 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                <Sparkles className="h-4 w-4" />
                Employer Profile Studio
              </div>

              <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
                Update your employer profile
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Add your photo, company details, location, and a professional
                description to make your profile look complete.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:p-8">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Profile Completion</h2>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200">
                  {completion}%
                </span>
              </div>

              <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 transition-all duration-500"
                  style={{ width: `${completion}%` }}
                />
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            onSubmit={handleSubmit}
            className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
              <div className="rounded-[28px] border border-white/10 bg-slate-900/40 p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    {formData.avatar ? (
                      <img
                        src={formData.avatar}
                        alt="Profile"
                        className="h-32 w-32 rounded-full object-cover ring-4 ring-cyan-400/20"
                      />
                    ) : (
                      <div className="flex h-32 w-32 items-center justify-center rounded-full bg-cyan-500/15 ring-4 ring-cyan-400/10">
                        <UserCircle2 className="h-20 w-20 text-cyan-300" />
                      </div>
                    )}

                    <label className="absolute bottom-1 right-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 shadow-lg">
                      <Camera className="h-5 w-5 text-white" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold">
                    {formData.name || "Employer Name"}
                  </h2>

                  <p className="mt-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-300">
                    employer
                  </p>

                  <div className="mt-6 w-full space-y-4 text-left text-sm text-slate-300">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <Mail className="h-4 w-4 text-cyan-300" />
                      <span className="truncate">
                        {user?.email || "No email available"}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <Building2 className="h-4 w-4 text-cyan-300" />
                      <span>{formData.companyName || "Company name"}</span>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <MapPin className="h-4 w-4 text-cyan-300" />
                      <span>{formData.location || "Location"}</span>
                    </div>
                  </div>

                  <label className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-cyan-400/30 bg-cyan-500/5 px-4 py-3 text-sm font-medium text-cyan-200">
                    <ImagePlus className="h-4 w-4" />
                    Upload Profile Picture
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Employer Information
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Update the public details that appear on your dashboard and
                    profile.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Full Name
                    </label>
                    <div className="relative">
                      <UserCircle2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Habib"
                        className="w-full rounded-2xl border border-white/10 bg-slate-900/70 py-3.5 pl-12 pr-4 text-white outline-none transition focus:border-cyan-400/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Company Name
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Your company name"
                        className="w-full rounded-2xl border border-white/10 bg-slate-900/70 py-3.5 pl-12 pr-4 text-white outline-none transition focus:border-cyan-400/40"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Dhaka, Bangladesh"
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/70 py-3.5 pl-12 pr-4 text-white outline-none transition focus:border-cyan-400/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Company Description
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                    <textarea
                      name="companyDescription"
                      rows={6}
                      value={formData.companyDescription}
                      onChange={handleChange}
                      placeholder="Write a short company description..."
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/70 py-3.5 pl-12 pr-4 text-white outline-none transition focus:border-cyan-400/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Bio
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                    <textarea
                      name="bio"
                      rows={5}
                      value={formData.bio}
                      onChange={handleChange}
                      placeholder="Write a short personal or company bio..."
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/70 py-3.5 pl-12 pr-4 text-white outline-none transition focus:border-cyan-400/40"
                    />
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3.5 font-semibold text-white shadow-lg transition hover:scale-[1.01] disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      <>
                        <Save className="h-5 w-5" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default EditProfileDetails;
