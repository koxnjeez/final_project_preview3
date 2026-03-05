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
        <button class="button-style" @click="deleteWish" v-if="deleteButton">
          Delete
        </button>
      </div>
    </footer>
  </dialog>
</template>

<script>
export default {
  props: {
    deleteButton: {
      type: Boolean,
      default: false,
    },
    modelValue: {
      type: Boolean,
      default: false,
    },
    message: {
      type: String,
      default: "Are you sure?",
    },
  },
  emits: ["update:modelValue", "deleteWish"],
  methods: {
    deleteWish() {
      this.$emit("deleteWish");
      this.$emit("update:modelValue", false);
    },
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
  background-color: #fff;
  font-weight: bold;
  border-radius: 20px;
  /* border: 2px solid #d000ff; */
  box-shadow: 0 0 25px #d000ff;
}
.buttons {
  display: flex;
  justify-content: space-between;
  gap: 0.7rem;
}
</style>
