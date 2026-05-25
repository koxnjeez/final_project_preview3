<template>
  <div
    class="modal-background"
    v-if="modelValue"
    @click="$emit('update:modelValue', false)"
  ></div>
  <dialog open v-if="modelValue">
    <section>{{ message }}</section>
    <footer>
      <div class="buttons">
        <button
          class="button-style cancel-button"
          @click="$emit('update:modelValue', false)"
        >
          Cancel
        </button>
        <slot name="confirmButton"></slot>
      </div>
    </footer>
  </dialog>
</template>

<script>
import { onMounted, onUnmounted } from "vue";

export default {
  props: {
    modelValue: {
      type: Boolean,
      default: false,
    },
    message: {
      type: String,
      default: "Are you sure?",
    },
  },
  emits: ["update:modelValue", "confirm"],

  setup(props, { emit }) {
    const handleKeybord = (e) => {
      console.log(`props.modelValue: ${props.modelValue}`);
      if (!props.modelValue) return;

      if (e.key === "Escape") {
        emit("update:modelValue", false);
      } else if (e.key === "Enter") {
        emit("confirm");
        emit("update:modelValue", false);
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
.modal-background {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100vh;
  z-index: 1;
  background-color: rgba(0, 0, 0, 0.6);
}
dialog {
  position: fixed;
  width: 30rem;
  height: 27vh;
  top: 36.5vh;
  left: 50% - 15rem;
  z-index: 10;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  background-color: #e9e9e975;
  box-shadow: 3px 3px 15px rgba(26, 146, 122, 0.7);
  backdrop-filter: blur(3px);
  font-weight: 700;
  border-radius: 20px;
}
.buttons {
  display: flex;
  justify-content: space-between;
  gap: 0.7rem;
}
.cancel-button:active {
  background-color: rgba(0, 0, 0, 0.8);
}
</style>
