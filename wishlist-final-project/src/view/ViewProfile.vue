<template>
  <div v-if="storeUser.user">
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
div {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.username {
  margin: 0;
  font-size: 22px;
  font-weight: bold;
}
</style>
