import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPath";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(true);

  const persistAuth = (userData) => {
    const authToken = userData?.token || "";

    setUser(userData);
    setToken(authToken);

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", authToken);
  };

  const clearAuth = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const fetchMe = useCallback(async () => {
    try {
      const res = await axiosInstance.get(API_PATHS.AUTH.ME);
      const currentUser = res.data;
      const savedToken = localStorage.getItem("token") || "";

      const mergedUser = {
        ...currentUser,
        token: savedToken,
      };

      setUser(mergedUser);
      localStorage.setItem("user", JSON.stringify(mergedUser));

      return mergedUser;
    } catch (error) {
      clearAuth();
      return null;
    }
  }, []);

  const login = async (payload) => {
    const res = await axiosInstance.post(API_PATHS.AUTH.LOGIN, payload);
    persistAuth(res.data);
    return res.data;
  };

  const register = async (payload) => {
    const res = await axiosInstance.post(API_PATHS.AUTH.REGISTER, payload);
    persistAuth(res.data);
    return res.data;
  };

  const updateProfile = async (payload) => {
    const res = await axiosInstance.put(API_PATHS.AUTH.UPDATE_PROFILE, payload);

    const updatedUser = {
      ...res.data.user,
      token,
    };

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));

    return updatedUser;
  };

  const logout = () => {
    clearAuth();
  };

  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem("token");

      if (!savedToken) {
        setLoading(false);
        return;
      }

      await fetchMe();
      setLoading(false);
    };

    initAuth();
  }, [fetchMe]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: !!token,
      login,
      register,
      logout,
      fetchMe,
      updateProfile,
      setUser,
    }),
    [user, token, loading, fetchMe],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};

export default AuthContext;
