<template>
  <div>
    <div class="unauthenticated" v-if="!storeUser.isAuthenticated">
      <label>Log in to your account</label>
      <router-link to="/auth">
        <button class="button-style">Log in</button>
      </router-link>
    </div>
    <div class="wishes" v-else>
      <add-edit-wish
        v-model="newWish"
        ref="addEditWishRef"
        title="Create own wishes!"
        placeholder="Enter wish..."
        @saveChanges="addNewWish"
        @oversizedWish="correctWish"
      >
        <template #button>
          <button
            class="button-style"
            @click="addNewWish"
            :disabled="!newWish || oversizedError"
          >
            Add wish
          </button>
        </template>
      </add-edit-wish>
      <div class="wishes-list">
        <transition-group name="wish-animation">
          <wish
            v-for="wish in storeWishes.wishes.slice().reverse()"
            :key="wish.id"
            :wish="wish"
            @deleteWish="storeWishes.deleteWish"
          ></wish>
        </transition-group>
      </div>
      <teleport to="body">
        <modal-wish
          v-model="oversizedError"
          message="Reached the limit. Max wish size is 200 symbols!"
          @confirm="addNewWish"
        >
          <template #confirmButton>
            <button class="button-style modal-button" @click="handleConfirm">
              Cut and add
            </button>
          </template>
        </modal-wish>
      </teleport>
    </div>
  </div>
</template>

<script>
import Wish from "@/components/wishes/Wish.vue";
import AddEditWish from "@/components/wishes/AddEditWish.vue";
import ModalWish from "@/components/wishes/ModalWish.vue";
import { useStoreWishes } from "@/stores/storeWishes";
import { useStoreUser } from "@/stores/storeUser";

export default {
  components: { Wish, AddEditWish, ModalWish },
  data() {
    return {
      storeWishes: useStoreWishes(),
      storeUser: useStoreUser(),
      oversizedError: false,
      newWish: "",
    };
  },
  methods: {
    addNewWish() {
      this.storeWishes.addNewWish(this.newWish);

      this.newWish = "";
      this.$refs.addEditWishRef.focusTextarea();
    },
    correctWish() {
      this.newWish = this.newWish.slice(0, 200);
      this.oversizedError = true;
    },
    handleConfirm() {
      this.addNewWish();
      this.oversizedError = false;
    },
  },
};
</script>

<style scoped>
.unauthenticated {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
@supports (display: grid) {
  .wishes {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.wishes-list {
  width: 94%;
  padding-left: 0rem;
  font-family: inherit;
  font-size: 20px;
  font-weight: bold;
  margin: 1.5rem;
  justify-self: end;
}
label {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 0;
}
.wish-animation-enter-from {
  opacity: 0;
  transform: translateY(-50px);
}
.wish-animation-enter-active {
  transition: all 0.3s ease-out;
}
.wish-animation-enter-to,
.wish-animation-leave-from {
  opacity: 1;
  transform: translate(0, 0);
}
.wish-animation-leave-active {
  transition: all 0.3s ease-in;
  position: absolute;
  width: 100%;
}
.wish-animation-leave-to {
  opacity: 0;
  transform: translateX(400px);
}
/* .wish-animation {
  position: absolute;
} */
.wish-animation-move {
  transition: transform 0.3s ease;
}
</style>
