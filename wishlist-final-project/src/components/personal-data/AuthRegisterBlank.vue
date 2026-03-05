<template>
  <form class="authentication" @submit.prevent="validateData">
    <label for="login-input">{{ title }}</label>
    <input
      type="text"
      placeholder="Login"
      class="active-element"
      v-model="login"
      ref="loginInputRef"
      id="login-input"
      @focus="retypeData"
    />
    <input
      type="password"
      placeholder="Password"
      class="active-element"
      v-model="password"
      @focus="retypeData"
    />
    <p class="error-message" v-if="validateError">
      All fields must be filled! (password at least 6 symbols)
    </p>
    <button type="submit" class="active-element">Submit</button>
    <slot name="mode-switch"></slot>
  </form>
</template>

<script>
export default {
  data() {
    return {
      login: "",
      password: "",
      validateError: false,
    };
  },
  props: {
    title: {
      type: String,
      default: "Input data",
    },
  },
  emits: ["submitForm"],
  methods: {
    validateData() {
      if (this.login === "" || this.password.length < 6) {
        this.validateError = true;
      } else {
        this.$emit("submitForm", this.login, this.password);
      }
    },
    retypeData() {
      this.validateError = false;
    },
  },
  mounted() {
    this.$refs.loginInputRef.focus();
  },
};
</script>

<style scoped>
.authentication {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 22%;
}
.active-element {
  height: 2.5rem;
  font-family: inherit;
  font-size: 15px;
  border: 1px solid #002426;
  border-radius: 5px;
}
.error-message {
  font-size: 14px;
  color: rgb(255, 60, 60);
  margin-bottom: 0;
}
label {
  font-size: 20px;
  margin-bottom: 0.7rem;
}
input {
  margin-top: 0.3rem;
  padding-left: 0.7rem;
  min-width: 13rem;
  width: 100%;
}
button {
  width: 7rem;
  margin-top: 1rem;
}
button:active {
  background-color: #c9c9c9;
}
</style>
