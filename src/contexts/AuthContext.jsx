import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import Loader from "../components/Loader";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [disabled, setDisabled] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
 
    const initAuth = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_API_URL}/api/auth/refresh`,
          { withCredentials: true }
        );

        setAccessToken(data?.accessToken);
        setUser(data.user);
        setDisabled(false);

      } catch {
        setAccessToken(null);
        setUser(null);
        setDisabled(true);
        // navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    initAuth();

  }, [navigate]);

  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      (res) => res,
      async (err) => {
        const originalRequest = err.config;

        if (originalRequest.url.includes("/auth/refresh")) {
          return Promise.reject(err);
        }

        if (err.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            const { data } = await axios.get(
              `${import.meta.env.VITE_BACKEND_API_URL}/api/auth/refresh`,
              { withCredentials: true }
            );

            setAccessToken(data?.accessToken);
            setUser(data?.user);
            setDisabled(false);

            originalRequest.headers[
              "Authorization"
            ] = `Bearer ${data.accessToken}`;
            return axios(originalRequest);
          } catch (refreshErr) {
            setAccessToken(null);
            setUser(null);
            setDisabled(true);
            navigate("/login");
            return Promise.reject(refreshErr);
          }
        }
        return Promise.reject(err);
      }
    );

    return () => axios.interceptors.response.eject(interceptor);
  }, [navigate]);

  return (
    <AuthContext.Provider
      value={{ user, setUser, accessToken, setAccessToken, loading, disabled }}
    >
      {loading ? <Loader/> : children }
      
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
