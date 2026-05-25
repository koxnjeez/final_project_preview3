<template>
  <div class="centering" v-if="storeUser.user">
    <p>Profile:</p>
    <p class="username">{{ storeUser.user.username }}</p>
    <button class="button-style cancel-button" @click="logout">Log out</button>
  </div>
</template>

<script>
import { useStoreUser } from "@/stores/storeUser";
export default {
  data() {
    return {
      storeUser: useStoreUser(),
    };
  },
  methods: {
    logout() {
      this.storeUser.logout();
      this.$router.replace("/auth");
    },
  },
};
</script>

<style scoped>
.username {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
}
</style>
