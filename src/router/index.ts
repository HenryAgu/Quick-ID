import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/components/views/HomeView.vue"),
    },
    {
      path: "/create-id",
      name: "create-id",
      component: () => import("@/components/views/CreateId.vue"),
    },
  ],
});

export default router;
