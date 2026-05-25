<template>
  <div class="header" :class="{ scrolled: isScrolled }">
    <router-link to="/">
      <h1 class="headtext">Wishlists</h1>
    </router-link>
    <div class="nav-icons">
      <router-link to="/" class="icon nav-icon">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 20H5C3.67441 19.9984 2.40356 19.4711 1.46622 18.5338C0.528882 17.5964 0.00158786 16.3256 0 15L0 5C0.00158786 3.67441 0.528882 2.40356 1.46622 1.46622C2.40356 0.528882 3.67441 0.00158786 5 0L15 0C16.3256 0.00158786 17.5964 0.528882 18.5338 1.46622C19.4711 2.40356 19.9984 3.67441 20 5V15C19.9984 16.3256 19.4711 17.5964 18.5338 18.5338C17.5964 19.4711 16.3256 19.9984 15 20ZM5 2C4.20435 2 3.44129 2.31607 2.87868 2.87868C2.31607 3.44129 2 4.20435 2 5V15C2 15.7956 2.31607 16.5587 2.87868 17.1213C3.44129 17.6839 4.20435 18 5 18H15C15.7956 18 16.5587 17.6839 17.1213 17.1213C17.6839 16.5587 18 15.7956 18 15V5C18 4.20435 17.6839 3.44129 17.1213 2.87868C16.5587 2.31607 15.7956 2 15 2H5ZM24 19V6C24 5.73478 23.8946 5.48043 23.7071 5.29289C23.5196 5.10536 23.2652 5 23 5C22.7348 5 22.4804 5.10536 22.2929 5.29289C22.1054 5.48043 22 5.73478 22 6V19C22 19.7956 21.6839 20.5587 21.1213 21.1213C20.5587 21.6839 19.7956 22 19 22H6C5.73478 22 5.48043 22.1054 5.29289 22.2929C5.10536 22.4804 5 22.7348 5 23C5 23.2652 5.10536 23.5196 5.29289 23.7071C5.48043 23.8946 5.73478 24 6 24H19C20.3256 23.9984 21.5964 23.4711 22.5338 22.5338C23.4711 21.5964 23.9984 20.3256 24 19Z"
            fill="currentColor"
          />
        </svg>
      </router-link>
      <router-link :to="profileButtonLink" class="icon nav-icon">
        <svg
          width="18"
          height="24"
          viewBox="0 0 18 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 24.0006H16V18.9576C15.9992 18.1736 15.6874 17.4219 15.133 16.8676C14.5787 16.3132 13.827 16.0014 13.043 16.0006H4.957C4.173 16.0014 3.42134 16.3132 2.86696 16.8676C2.31259 17.4219 2.00079 18.1736 2 18.9576V24.0006H0V18.9576C0.00158783 17.6434 0.524351 16.3835 1.45363 15.4542C2.3829 14.525 3.64281 14.0022 4.957 14.0006H13.043C14.3572 14.0022 15.6171 14.525 16.5464 15.4542C17.4756 16.3835 17.9984 17.6434 18 18.9576V24.0006Z"
            fill="currentColor"
          />
          <path
            d="M8.99994 11.9999C7.81325 11.9999 6.65322 11.648 5.66652 10.9888C4.67983 10.3295 3.91079 9.3924 3.45666 8.29604C3.00254 7.19969 2.88372 5.99329 3.11523 4.8294C3.34674 3.66551 3.91819 2.59642 4.7573 1.7573C5.59642 0.918186 6.66551 0.346741 7.8294 0.11523C8.99329 -0.116281 10.1997 0.00253868 11.296 0.456664C12.3924 0.91079 13.3295 1.67983 13.9888 2.66652C14.648 3.65321 14.9999 4.81325 14.9999 5.99994C14.9984 7.59075 14.3657 9.11595 13.2408 10.2408C12.116 11.3657 10.5908 11.9984 8.99994 11.9999ZM8.99994 1.99994C8.20882 1.99994 7.43546 2.23454 6.77766 2.67406C6.11987 3.11359 5.60717 3.7383 5.30442 4.46921C5.00167 5.20011 4.92246 6.00438 5.0768 6.7803C5.23114 7.55623 5.6121 8.26896 6.17151 8.82837C6.73093 9.38778 7.44366 9.76874 8.21958 9.92308C8.99551 10.0774 9.79977 9.99821 10.5307 9.69546C11.2616 9.39271 11.8863 8.88002 12.3258 8.22222C12.7653 7.56443 12.9999 6.79107 12.9999 5.99994C12.9999 4.93908 12.5785 3.92166 11.8284 3.17151C11.0782 2.42137 10.0608 1.99994 8.99994 1.99994Z"
            fill="currentColor"
          />
        </svg>
      </router-link>
    </div>
  </div>
</template>

<script>
import { useStoreUser } from "@/stores/storeUser";

export default {
  data() {
    return {
      storeUser: useStoreUser(),
      isScrolled: false,
    };
  },
  computed: {
    profileButtonLink() {
      return this.storeUser.isAuthenticated ? "/profile" : "/auth";
    },
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll);
    this.handleScroll();
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  },
  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 20;
    },
  },
};
</script>

<style scoped>
.header {
  display: flex;
  width: 100%;
  position: fixed;
  background-color: transparent;
  height: 4.5rem;
  align-items: center;
  justify-content: center;
  z-index: 1;
}
.scrolled {
  backdrop-filter: blur(20px);
}
.headtext {
  /* font-family: "Courier New", monospace; */
  color: #fff;
  font-size: 35px;
  font-weight: 700;
  margin: 0;
}
.nav-icons {
  position: absolute;
  right: 1.3rem;
  display: flex;
  gap: 1rem;
}
.nav-icon {
  color: #444;
  position: relative;
  padding-bottom: 0.45rem;
}
.nav-icon.active {
  color: #ccc;
}
.nav-icon::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -0.15rem;
  width: 14px;
  height: 3px;
  background-color: #ccc;
  border-radius: 20px;
  opacity: 0;
  transform: translateX(-50%) translateY(6px) scaleX(0.5);
  transition:
    opacity 0.2s ease-out,
    transform 0.2s ease-out;
}
.nav-icon.active::after {
  opacity: 1;
  transform: translateX(-50%) translateY(0) scaleX(1);
}
</style>
