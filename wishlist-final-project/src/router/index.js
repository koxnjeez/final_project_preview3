import { createRouter, createWebHashHistory } from "vue-router";
import { useStoreUser } from "@/stores/storeUser";
import { useStoreWishes } from "@/stores/storeWishes";
import ViewAuth from "../view/ViewAuth.vue";
import ViewRegister from "../view/ViewRegister.vue";
import ViewWishes from "../view/ViewWishes.vue";
import ViewEditWish from "@/view/ViewEditWish.vue";
import ViewProfile from "@/view/ViewProfile.vue";
import ViewNotFound from "@/view/ViewNotFound.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      name: "wishes",
      component: ViewWishes,
    },
    {
      path: "/editWish/:id",
      name: "edit-wish",
      component: ViewEditWish,
    },
    {
      path: "/register",
      name: "register",
      component: ViewRegister,
    },
    {
      path: "/auth",
      name: "auth",
      component: ViewAuth,
    },
    {
      path: "/profile",
      name: "profile",
      component: ViewProfile,
    },
    {
      path: "/:notFound(.*)",
      component: ViewNotFound,
    },
  ],
  linkActiveClass: "active",
});

router.beforeEach(async (to, _, next) => {
  const storeUser = useStoreUser();
  const storeWishes = useStoreWishes();

  if (localStorage.getItem("token")) {
    try {
      await storeUser.fetchUser();
      await storeWishes.loadWishes();
    } catch {
      storeUser.logout();
    }
  }

  if (
    (to.name === "auth" || to.name === "register") &&
    storeUser.isAuthenticated
  ) {
    return next("/profile");
  } else if (to.name === "profile" && !storeUser.isAuthenticated) {
    return next("/auth");
  } else if (to.name === "edit-wish") {
    if (!storeUser.isAuthenticated) {
      return next("/notFound");
    }
    const index = storeWishes.wishes.findIndex(
      (wish) => wish.id === Number(to.params.id),
    );
    if (index < 0) {
      return next("/notFound");
    }
    if (storeUser.user.id !== storeWishes.wishes[index].owner_id) {
      return next("/notFound");
    }
  }
  return next();
});

export default router;
