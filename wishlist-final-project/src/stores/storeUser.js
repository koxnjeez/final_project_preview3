import { defineStore } from "pinia";
import api from "@/api/api";

export const useStoreUser = defineStore("storeUser", {
  state: () => {
    return {
      user: null,
      isAuthenticated: false,
    };
  },
  actions: {
    async register(username, password) {
      try {
        await api.post("/auth/", {
          username: username,
          password: password,
        });
      } catch (error) {
        console.error("Failed registration:", error);
      }
    },
    async login(username, password) {
      try {
        const formData = new URLSearchParams();
        formData.append("username", username);
        formData.append("password", password);

        const response = await api.post("/auth/token", formData);

        const token = response.data.access_token;
        localStorage.setItem("token", token);

        await this.fetchUser();
      } catch (error) {
        if (error.response?.status === 401) {
          alert("Wrong username or password.");
        }

        console.error("Failed login:", error);
      }
    },
    async fetchUser() {
      try {
        const response = await api.get("/auth/me");
        this.user = response.data;
        this.isAuthenticated = true;
      } catch (error) {
        this.logout();
        console.error("Failed user fetching:", error);
      }
    },
    async logout() {
      localStorage.removeItem("token");
      this.user = null;
      this.isAuthenticated = false;
    },
  },
});
