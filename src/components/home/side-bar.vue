<script lang="ts">
import { RouterLink } from 'vue-router';

interface Feature {
  icon: string;
  description: string;
}
export default {
  data() {
    return {
      features: [
        {
          icon: "/icons/MagicWand.svg",
          description: "No design knowledge needed",
        },
        {
          icon: "/icons/MagicWand-1.svg",
          description: "Real Time Edits",
        },
        {
          icon: "/icons/MagicWand-2.svg",
          description: "QR and PDF export",
        },
      ] as Feature[],
    };
  },
};
</script>

<template>
  <aside class="px-5 py-14 lg:px-[100px] lg:py-[47px]">
    <img src="/Logo.svg" alt="logo" />
    <div class="my-20 flex flex-col gap-y-8 font-neue">
      <h1 class="text-[64px] leading-[60px] font-medium text-[#1543B3]">
        Build Your ID in <br />
        2 Minutes Flat!
      </h1>
      <p class="max-w-[400px] text-black font-normal text-xl">
        Whether you're suiting up a company, managing a school institution, or
        running a local organization, we've got templates that'll fit like a
        glove.
      </p>
      <RouterLink to="/create-id"
        class="w-fit bg-[#1543B3] py-4 px-6 rounded-3xl text-white flex items-center gap-x-3 cursor-pointer"
      >
        <span>Get Started for Free</span>
        <img src="/icons/CaretRight.svg" alt="caret-right" class="w-4 h-4" />
      </RouterLink>
    </div>
    <div
      class="border-[#E0E0E0] border-[0.5px] w-fit py-6.5 px-8 rounded-3xl flex flex-col gap-y-4 backdrop-blur-md"
    >
      <div
        class="flex items-center gap-x-4"
        v-for="(feature, index) in features"
        :key="index"
      >
        <img :src="feature.icon" alt="icon" class="w-7.5 h-7.5"/>
        <p class="font-neue text-[#1543B3] text-xl font-normal ">
          {{ feature.description }}
        </p>
      </div>
    </div>
  </aside>
</template>
