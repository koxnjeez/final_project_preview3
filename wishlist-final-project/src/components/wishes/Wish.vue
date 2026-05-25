<template>
  <div class="wish">
    <div class="edit-delete-options">
      <router-link :to="`/editWish/${wish.id}`">
        <div class="icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22.94 1.05872C22.2602 0.379917 21.3387 -0.00134277 20.378 -0.00134277C19.4173 -0.00134277 18.4958 0.379917 17.816 1.05872L0 18.8747V23.9987H5.124L22.94 6.18272C23.6186 5.50274 23.9997 4.58135 23.9997 3.62072C23.9997 2.66009 23.6186 1.7387 22.94 1.05872ZM4.3 21.9987H2V19.6987L15.31 6.39872L17.61 8.69872L4.3 21.9987ZM21.526 4.76872L19.019 7.27572L16.724 4.97572L19.23 2.47272C19.535 2.16772 19.9487 1.99637 20.38 1.99637C20.8113 1.99637 21.225 2.16772 21.53 2.47272C21.835 2.77772 22.0063 3.19139 22.0063 3.62272C22.0063 4.05405 21.835 4.46772 21.53 4.77272L21.526 4.76872Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </router-link>
      <div class="icon" @click.prevent="isModalVisible = true">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 4H15V2C15 1.46957 14.7893 0.960859 14.4142 0.585786C14.0391 0.210714 13.5304 0 13 0L7 0C6.46957 0 5.96086 0.210714 5.58579 0.585786C5.21071 0.960859 5 1.46957 5 2V4H0V6H2V21C2 21.7956 2.31607 22.5587 2.87868 23.1213C3.44129 23.6839 4.20435 24 5 24H15C15.7956 24 16.5587 23.6839 17.1213 23.1213C17.6839 22.5587 18 21.7956 18 21V6H20V4ZM7 2H13V4H7V2ZM16 21C16 21.2652 15.8946 21.5196 15.7071 21.7071C15.5196 21.8946 15.2652 22 15 22H5C4.73478 22 4.48043 21.8946 4.29289 21.7071C4.10536 21.5196 4 21.2652 4 21V6H16V21Z"
            fill="currentColor"
          />
          <path
            d="M8.99984 9.99939H6.99985V17.9994H8.99984V9.99939Z"
            fill="currentColor"
          />
          <path
            d="M13.0002 9.99939H11.0002V17.9994H13.0002V9.99939Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
    <div class="wish-content">
      <div class="wish-text">
        {{ wish.content }}
      </div>
      <div class="characters-count">
        <div>{{ charactersLength }}</div>
        <div>char</div>
      </div>
    </div>
    <teleport to="body">
      <modal-wish
        v-model="isModalVisible"
        message="Are you sure you want delete the note?"
        @confirm="handleDelete"
      >
        <template #confirmButton>
          <button
            class="button-style modal-button"
            @click="
              handleDelete();
              isModalVisible = false;
            "
          >
            Delete
          </button>
        </template>
      </modal-wish>
    </teleport>
  </div>
</template>

<script>
import { useStoreWishes } from "@/stores/storeWishes";
import ModalWish from "./ModalWish.vue";

export default {
  components: {
    ModalWish,
  },
  data() {
    return {
      storeWishes: useStoreWishes(),
      isModalVisible: false,
      localId: this.wish.id,
    };
  },
  emits: ["deleteWish"],
  props: {
    wish: {
      type: Object,
      required: true,
    },
  },
  computed: {
    charactersLength() {
      return this.wish.content.length;
    },
  },
  methods: {
    handleDelete() {
      this.$emit("deleteWish", this.localId);
    },
  },
};
</script>

<style scoped>
.wish-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(5px) saturate(4); /* позволяет добавлять фильтры к области */
  color: #ccc;
  box-sizing: border-box;
  width: 100%;
  max-width: 47rem;
  border: 2px solid rgba(0, 0, 0, 0.6);
  padding: 2rem 0.7rem 2rem 2rem;
  border-radius: 33px;
}
.wish {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  gap: 0.5rem;
  align-items: center;
}
.icon {
  margin: 0.5rem 0;
}
.characters-count {
  font-size: 13px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.wish-text {
  margin-right: 0.7rem;
  hyphens: auto;
  overflow-wrap: anywhere;
  word-break: break-word;
}
</style>
