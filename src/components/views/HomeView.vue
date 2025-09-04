<script>
import Sidebar from "../home/side-bar.vue";

export default {
  components: {
    Sidebar,
  },
  data() {},
};
</script>

<template>
  <main
    class="h-full w-full bg-[url(/background.png)] bg-no-repeat bg-cover flex lg:flex-row flex-col"
  >
    <div class="basis-full lg:basis-[40%]">
      <Sidebar />
    </div>
    <div class="basis-full lg:basis-[60%] hidden lg:inline-block">
      <img src="/Card.png" alt="Card" class="mt-[-60px] w-full" />
    </div>
  </main>
</template>
