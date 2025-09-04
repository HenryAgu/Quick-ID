<script>
export default {
  name: "CardSamples",
  props: {
    sampleData: {
      type: Object,
      required: true,
    },
  },
};
</script>

<template>
  <section class="flex flex-col bg-white items-center justify-center">
    <!-- <div class="">
      <p>{{ sampleData.title }}</p>
      <p>{{ sampleData.sex }}</p>
    </div> -->
    <div
      class="custom-shadow border border-[#E8E8E8] rounded-xl flex flex-col w-[374px]"
    >
      <img
        src="/card-image.png"
        alt="card-image"
        class="h-[280px] w-full rounded-t-xl aspect-[280/371]"
      />
      <div class="p-6 flex flex-col gap-y-4.5">
        <div class="flex flex-col gap-y-1">
          <h1 class="max-w-[91px] text-xl font-bold text-black">
            Esther Mbadiwe
          </h1>
          <p class="text-sm text-black font-normal">Data Analyst</p>
        </div>
        <div class="flex flex-col gap-y-1">
          <span class="text-sm text-black font-normal">@esthermbadiwe</span>
          <div class="flex items-center gap-x-2.5">
            <div class="">
              <svg
                width="12"
                height="10"
                viewBox="0 0 12 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.09531 0.333496H10.7313L7.15798 4.28683L11.362 9.66683H8.06998L5.49198 6.40416L2.54198 9.66683H0.905313L4.72798 5.43816L0.695312 0.333496H4.06998L6.40065 3.31616L9.09531 0.333496Z"
                  fill="black"
                />
              </svg>
            </div>
            <div class="">
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.667969 2.6665C0.667969 1.56184 1.5633 0.666504 2.66797 0.666504H9.33463C10.4393 0.666504 11.3346 1.56184 11.3346 2.6665V9.33317C11.3346 10.4378 10.4393 11.3332 9.33463 11.3332H2.66797C1.5633 11.3332 0.667969 10.4378 0.667969 9.33317V2.6665ZM3.9013 9.59517V4.77917H2.29064V9.59517H3.9013ZM3.09597 4.12117C3.6573 4.12117 4.0073 3.75184 4.0073 3.28917C3.99664 2.8165 3.6573 2.45717 3.10664 2.45717C2.5553 2.45717 2.1953 2.8165 2.1953 3.28917C2.1953 3.75184 2.54464 4.12117 3.0853 4.12117H3.09597ZM6.40397 9.59517V6.90584C6.40397 6.76184 6.41463 6.6185 6.45663 6.51517C6.5733 6.22784 6.83864 5.92984 7.2833 5.92984C7.86664 5.92984 8.09997 6.37117 8.09997 7.01917V9.59517H9.71063V6.83384C9.71063 5.3545 8.91597 4.66584 7.85597 4.66584C7.0013 4.66584 6.61797 5.1325 6.40397 5.46117V4.77917H4.79264C4.81397 5.22917 4.7933 9.56784 4.79264 9.59584L6.40397 9.59517Z"
                  fill="black"
                />
              </svg>
            </div>
            <div class="">
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.667969 3.77784C0.667969 2.05917 2.06064 0.666504 3.7793 0.666504H8.2233C9.94197 0.666504 11.3346 2.05917 11.3346 3.77784V8.22184C11.3346 9.9405 9.94197 11.3332 8.2233 11.3332H3.7793C2.06064 11.3332 0.667969 9.9405 0.667969 8.22184V3.77784ZM8.2233 2.8885C8.21597 3.21117 8.38397 3.51184 8.66197 3.67517C8.93997 3.8385 9.28397 3.8385 9.56197 3.67517C9.83997 3.5125 10.008 3.21117 10.0006 2.88917C9.98997 2.40584 9.5953 2.01984 9.11263 2.01984C8.6293 2.01984 8.23463 2.40584 8.2233 2.8885ZM3.7793 5.99984C3.7793 7.22717 4.77464 8.2225 6.00197 8.22184C7.2293 8.22184 8.22397 7.2265 8.22397 5.99917C8.22397 4.77184 7.22863 3.77717 6.0013 3.77717C4.77397 3.77717 3.77864 4.7725 3.7793 5.99984Z"
                  fill="black"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
