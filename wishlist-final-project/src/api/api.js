import axios from "axios";
import { useStoreUser } from "@/stores/storeUser";
import router from "@/router";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const userStore = useStoreUser();

    if (error.response?.status === 401) {
      userStore.logout();

      router.push("/auth");
    }

    return Promise.reject(error);
  },
);

export default api;
