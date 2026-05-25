<template>
  <div class="edit-page">
    <add-edit-wish
      v-model="editedNoteContent"
      ref="addEditWishRef"
      bgColor="edit"
      title="Edit current wish"
      placeholder="Enter wish..."
      @saveChanges="saveWish"
      @oversizedWish="correctWish"
    >
      <template #button>
        <router-link to="/">
          <button class="button-style cancel-button">Cancel</button>
        </router-link>
        <button
          class="button-style"
          @click="saveWish"
          :disabled="!editedNoteContent || oversizedError"
        >
          Save wish
        </button>
      </template>
    </add-edit-wish>
    <teleport to="body">
      <modal-wish
        v-model="oversizedError"
        message="Reached the limit. Max wish size is 200 symbols!"
        @confirm="saveWish"
      >
        <template #confirmButton>
          <button
            class="button-style modal-button"
            @click="
              saveWish();
              oversizedError = false;
            "
          >
            Cut and save
          </button>
        </template>
      </modal-wish>
    </teleport>
  </div>
</template>

<script>
import AddEditWish from "@/components/wishes/AddEditWish.vue";
import ModalWish from "@/components/wishes/ModalWish.vue";
import { onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useStoreWishes } from "@/stores/storeWishes";

export default {
  components: {
    AddEditWish,
    ModalWish,
  },
  data() {
    return {
      storeWishes: useStoreWishes(),
      oversizedError: false,
      editedNoteContent: "",
    };
  },
  methods: {
    saveWish() {
      this.storeWishes.updateWish(
        this.$route.params.id,
        this.editedNoteContent,
      );
      this.$router.push("/");
    },
    correctWish() {
      this.editedNoteContent = this.editedNoteContent.slice(0, 200);
      this.oversizedError = true;
    },
  },
  mounted() {
    this.editedNoteContent = this.storeWishes.getWishContent(
      this.$route.params.id,
    );
  },

  setup() {
    const router = useRouter();

    const handleKeybord = (e) => {
      if (e.key === "Escape") {
        router.push("/");
      }
    };

    onMounted(() => {
      document.addEventListener("keyup", handleKeybord);
    });
    onUnmounted(() => {
      document.removeEventListener("keyup", handleKeybord);
    });
  },
};
</script>

<style scoped>
.edit-page {
  width: 50%;
}
</style>
