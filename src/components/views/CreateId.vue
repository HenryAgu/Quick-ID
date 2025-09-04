<script>
import CardSamples from "../create-id/card-samples.vue";
import CreateIdForm from "../create-id/create-id-form.vue";

export default {
  components: {
    CreateIdForm,
    CardSamples,
  },
  data() {
    return {
      sampleData: {
        title: "Henry Agu",
        sex: "Male",
      },
    };
  },
};
</script>
<template>
  <main class="flex lg:flex-row flex-col gap-y-10 my-14 lg:my-0">
    <CreateIdForm class="basis-full lg:basis-[50%]" />
    <CardSamples class="basis-full lg:basis-[50%]" :sample-data="sampleData"/>
  </main>
</template>
