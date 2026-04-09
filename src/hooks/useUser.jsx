import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { useNavigate } from "react-router-dom";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";

export const useUser = () => {
  const { user, setUser, clearUser } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Already have a user — nothing to fetch
    if (user) return;

    let isMounted = true;

    const fetchUserInfo = async () => {
      try {
        const { data } = await axiosConfig.get(API_ENDPOINTS.GET_USER_INFO);
        if (isMounted && data) setUser(data);
      } catch (error) {
        console.error("Failed to fetch user info:", error);
        if (isMounted) {
          clearUser();
          navigate("/login", { replace: true });
        }
      }
    };

    fetchUserInfo();

    return () => {
      isMounted = false;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return { user };
};