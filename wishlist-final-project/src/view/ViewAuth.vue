<template>
  <auth-register-blank title="Log in" @submitForm="authorize">
    <template #mode-switch>
      <router-link to="/register">Don't have an account?</router-link>
    </template>
  </auth-register-blank>
</template>

<script>
import AuthRegisterBlank from "@/components/personal-data/AuthRegisterBlank.vue";
import { useStoreUser } from "@/stores/storeUser";
import { useStoreWishes } from "@/stores/storeWishes";
export default {
  components: { AuthRegisterBlank },
  data() {
    return {
      login: "",
      password: "",
      storeUser: useStoreUser(),
      storeWishes: useStoreWishes(),
    };
  },
  methods: {
    async authorize(login, password) {
      try {
        await this.storeUser.login(login, password);
        if (!this.storeUser.isAuthenticated) {
          return;
        }

        await this.storeWishes.loadWishes();
        this.$router.replace("/");
      } catch (e) {}
    },
  },
};
</script>

<style scoped>
a {
  margin-top: 0.3rem;
  font-size: 12px;
  color: #bafffc;
}
a:active {
  color: #a8c7ff;
}
</style>
