import { defineStore } from "pinia";
import api from "@/api/api";

export const useStoreWishes = defineStore("storeWishes", {
  state: () => {
    return {
      wishes: [],
    };
  },
  actions: {
    async addNewWish(wishToAddContent) {
      try {
        const response = await api.post("/wish", {
          content: wishToAddContent,
        });

        this.wishes.push(response.data);
      } catch (error) {
        console.error("Failed wish creating:", error);
      }
    },
    async loadWishes() {
      try {
        const response = await api.get("/");
        this.wishes = response.data;
      } catch (error) {
        console.error("Failed loading wishes:", error);
      }
    },
    async updateWish(id, content) {
      try {
        await api.put(`/wish/${id}`, {
          content: content,
        });
      } catch (error) {
        if (error.response?.status === 404) {
          alert("Wish is not found.");
        }

        console.error("Failed wish updating:", error);
      }
    },
    async deleteWish(idToDelete) {
      try {
        await api.delete(`/wish/${idToDelete}`);
        this.wishes.splice(
          this.wishes.findIndex((wish) => wish.id === idToDelete),
          1,
        );
      } catch (error) {
        if (error.response?.status === 404) {
          alert("Wish is not found.");
        }

        console.error("Failed wish delete:", error);
      }
    },
  },
  getters: {
    getWishContent: (state) => {
      return (id) => {
        return state.wishes.find((wish) => wish.id === Number(id)).content;
      };
    },
  },
});
