import axios from "axios";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LoggedInContext, LoggedOutTriggeredContext } from "../context/LoggedInProvider.tsx";
import { DefaultEmptyUser } from "../data/User.ts";
import { UserContext } from "../context/UserContextProvider.tsx";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_EXTERNAL_URL}`,
  withCredentials: true, // include cookies
});

export const useApi = () => {
  const { setIsLoggedIn } = useContext(LoggedInContext);
  const { setLogoutTriggered } = useContext(LoggedOutTriggeredContext);
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  // Request interceptor to attach access token
  api.interceptors.request.use(
    (config) => {
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );

  // Response interceptor to handle authorization and errors
  api.interceptors.response.use(
    (response) => {
      // If the response has a new Authorization header, update the token
      const authHeader = response.headers["authorization"];
      if (authHeader) {
        // Directly store the entire Authorization header value
        api.defaults.headers.common["Authorization"] = authHeader;
      }
      return response;
    },
    async (error) => {
      const originalRequest = error.config;

      // Handle 401 error (Unauthorized)
      if (error.response && error.response.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        // Request a new access token using the refresh token
        return await api
          .get("auth/refresh-token", { withCredentials: true })
          .then((response) => {
            const newAuthHeader = response.data; // Assuming the response has the full "Bearer <token>" string

            // Update the access token in context and in Axios headers
            api.defaults.headers.common["Authorization"] = newAuthHeader;
            originalRequest.headers["Authorization"] = newAuthHeader;

            // Retry the original request with the new token
            return api(originalRequest);
          })
          .catch((refreshError) => {
            // If the refresh token fails, navigate to log in and clear tokens
            setIsLoggedIn(false);
            setLogoutTriggered(true);
            setUser(DefaultEmptyUser);
            // navigate("/login");
            return Promise.reject(refreshError);
          });
      }

      return Promise.reject(error);
    },
  );

  const cancelTokenSource = axios.CancelToken.source();
  return { api, cancelTokenSource };
};
