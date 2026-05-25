<template>
  <div class="input-container">
    <label for="wish-textarea">{{ title }}</label>
    <textarea
      class="wish-textarea"
      id="wish-textarea"
      ref="newWishTextareaRef"
      :placeholder="`${placeholder}`"
      :class="bgColor"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      @keyup.prevent.enter="saveWish($event.target.value)"
    ></textarea>
    <div class="buttons-container">
      <slot name="button"></slot>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    modelValue: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      default: "Enter smth...",
    },
    placeholder: {
      type: String,
      default: "Enter smth...",
    },
    bgColor: {
      type: String,
      default: "basic",
    },
  },
  emits: ["update:modelValue", "saveChanges", "oversizedWish"],
  watch: {
    modelValue(wish) {
      if (wish.length > 200) {
        this.$emit("oversizedWish");
      }
    },
  },
  methods: {
    focusTextarea() {
      this.$refs.newWishTextareaRef.focus();
    },
    saveWish(val) {
      // this.$emit("update:modelValue", val.slice(0, -1));
      this.$emit("update:modelValue", val.replace(/\n/g, "").trim());
      this.$emit("saveChanges");
    },
  },
  mounted() {
    this.focusTextarea();
  },
};
</script>

<style scoped>
.buttons-container {
  display: flex;
  margin-top: 0.3rem;
  gap: 0.5rem;
}
.input-container {
  font-size: 20px;
  margin: 1rem;
  font-family: inherit;
}
.wish-textarea {
  height: 6rem;
  width: 58.6%;
  padding: 0.7rem;
  min-width: 11rem;
  max-width: 30rem;
  min-height: 2.5rem;
  margin-top: 0.7rem;
  font-family: inherit;
  font-size: 15px;
  font-weight: 300;
  background-color: #1b1b1bd8;
  color: #ccc;
  border: 1px solid #002426;
  border-radius: 5px;
  display: block;
}
.wish-textarea:focus {
  outline: none;
}
.basic {
  box-shadow: 3px 3px 10px rgba(26, 146, 122, 0.3);
}
.edit {
  box-shadow: 3px 3px 10px rgba(255, 80, 31, 0.414);
}
</style>
