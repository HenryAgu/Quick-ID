<script>
export default {
  name: "CreateIdForm",
  data(){
    return{
      image: null,
      name: "",
      role: "",
      twitter: "",
      linkedin: "",
      instagram: "",
      color: "",
    }
  }
}
</script>

<template>
  <section class="lg:px-20 lg:py-10 px-5 bg-[#F8FAFA] h-screen font-neue">
    <div class="flex flex-col gap-y-3 shrink-0">
      <span class="text-[#1543B3] text-[32px] font-medium">Create Your ID</span>
      <span class="text-sm font-normal text-[#6F6F6F]"
        >Input your details and upload the necessary files</span
      >
    </div>
    <form
      action=""
      class="mt-10 flex flex-col gap-y-4.5 overflow-y-auto flex-1 h-[70vh] px-2 py-4"
    >
      <!-- Image -->
      <div class="flex flex-col gap-y-3">
        <label for="image" class="text-base text-black font-medium">
          Upload your preferred photo
        </label>

        <!-- Dropzone-style wrapper -->
        <label
          for="image"
          class="flex flex-col items-center justify-center h-[236px] rounded-xl border border-[#E2E2E2] cursor-pointer transition-all duration-200 hover:border-[#1543B3]"
        >
          <!-- Upload icon -->
          <svg
            width="44"
            height="52"
            viewBox="0 0 44 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M43.415 14.585L29.415 0.585001C29.2291 0.399332 29.0085 0.252104 28.7657 0.151728C28.5229 0.0513516 28.2627 -0.000205972 28 6.18397e-07H4C2.93913 6.18397e-07 1.92172 0.421428 1.17157 1.17157C0.421427 1.92172 0 2.93913 0 4V48C0 49.0609 0.421427 50.0783 1.17157 50.8284C1.92172 51.5786 2.93913 52 4 52H40C41.0609 52 42.0783 51.5786 42.8284 50.8284C43.5786 50.0783 44 49.0609 44 48V16C44.0002 15.7373 43.9487 15.4771 43.8483 15.2343C43.7479 14.9915 43.6007 14.7709 43.415 14.585ZM29.415 31.415C29.2293 31.601 29.0087 31.7485 28.7659 31.8491C28.5231 31.9498 28.2628 32.0016 28 32.0016C27.7372 32.0016 27.4769 31.9498 27.2341 31.8491C26.9913 31.7485 26.7707 31.601 26.585 31.415L24 28.8275V40C24 40.5304 23.7893 41.0391 23.4142 41.4142C23.0391 41.7893 22.5304 42 22 42C21.4696 42 20.9609 41.7893 20.5858 41.4142C20.2107 41.0391 20 40.5304 20 40V28.8275L17.415 31.415C17.2292 31.6008 17.0086 31.7482 16.7658 31.8488C16.523 31.9494 16.2628 32.0011 16 32.0011C15.7372 32.0011 15.477 31.9494 15.2342 31.8488C14.9914 31.7482 14.7708 31.6008 14.585 31.415C14.3992 31.2292 14.2518 31.0086 14.1512 30.7658C14.0506 30.523 13.9989 30.2628 13.9989 30C13.9989 29.7372 14.0506 29.477 14.1512 29.2342C14.2518 28.9914 14.3992 28.7708 14.585 28.585L20.585 22.585C20.7707 22.399 20.9913 22.2515 21.2341 22.1509C21.4769 22.0502 21.7372 21.9984 22 21.9984C22.2628 21.9984 22.5231 22.0502 22.7659 22.1509C23.0087 22.2515 23.2293 22.399 23.415 22.585L29.415 28.585C29.601 28.7707 29.7485 28.9913 29.8491 29.2341C29.9498 29.4769 30.0016 29.7372 30.0016 30C30.0016 30.2628 29.9498 30.5231 29.8491 30.7659C29.7485 31.0087 29.601 31.2293 29.415 31.415ZM28 16V5L39 16H28Z"
              fill="#1543B3"
            />
          </svg>

          <!-- Upload text -->
          <div class="mt-5">
            <p class="text-sm text-[#1543B3] font-medium">Click to upload</p>
            <p class="text-sm text-[#6F6F6F]">or drag and drop</p>
          </div>
        </label>

        <!-- Hidden input -->
        <input id="image" type="file" class="hidden" accept="image/*" name="image" @change="onImageUpload"/>
      </div>

      <!-- Name -->
      <div class="flex flex-col gap-y-3">
        <label for="name" class="text-base text-black font-medium">Name</label>
        <input
          type="text"
          name="name"
          class="py-4 px-2.5 rounded-xl border border-[#E2E2E2] text-sm font-normal text-[#6F6F6F]"
          placeholder="First , Middle and Last Name"
          v-model="name"
        />
      </div>

      <!-- Job Title -->
      <div class="flex flex-col gap-y-3">
        <label for="job" class="text-base text-black font-medium"
          >Job Title</label
        >
        <input
          type="text"
          name="role"
          class="py-4 px-2.5 rounded-xl border border-[#E2E2E2] text-sm font-normal text-[#6F6F6F]"
          placeholder="Software Engineer, Clerk, CEO..."
          v-model="role"
        />
      </div>

      <!-- x -->
      <div class="flex flex-col gap-y-3">
        <label for="x" class="text-base text-black font-medium">X</label>
        <input
          type="text"
          name="twitter"
          class="py-4 px-2.5 rounded-xl border border-[#E2E2E2] text-sm font-normal text-[#6F6F6F]"
          placeholder="@jennyoh"
          v-model="twitter"
        />
      </div>

      <!-- Linkedin -->
      <div class="flex flex-col gap-y-3">
        <label for="linkedin" class="text-base text-black font-medium"
          >Linkedin</label
        >
        <input
          type="text"
          name="linkedin"
          class="py-4 px-2.5 rounded-xl border border-[#E2E2E2] text-sm font-normal text-[#6F6F6F]"
          placeholder="@jennyoh"
          v-model="linkedin"
        />
      </div>

      <!-- Instagram -->
      <div class="flex flex-col gap-y-3">
        <label for="instagram" class="text-base text-black font-medium"
          >Instagram</label
        >
        <input
          type="text"
          name="instagram"
          class="py-4 px-2.5 rounded-xl border border-[#E2E2E2] text-sm font-normal text-[#6F6F6F]"
          placeholder="@jennyoh"
          v-model="instagram"
        />
      </div>

      <!-- Brand Color -->
      <div class="flex flex-col gap-y-3">
        <label for="color" class="text-base text-black font-medium"
          >Brand Color</label
        >
        <input
          type="text"
          name="color"
          class="py-4 px-2.5 rounded-xl border border-[#E2E2E2] text-sm font-normal text-[#6F6F6F]"
          placeholder="Input Hex code,  E.g #1543B3"
          v-model="color"
        />
      </div>
      <div class="mt-10">
        <button
          type="submit"
          class="bg-[#1543B3] flex items-center gap-x-2 px-6 py-4 rounded-3xl border-[0.5px] border-[#E4E4E4] cursor-pointer"
        >
          <span class="text-lg text-white font-medium">Generate ID</span
          ><svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M23.2507 14.25C23.2507 14.4489 23.1717 14.6397 23.031 14.7803C22.8904 14.921 22.6996 15 22.5007 15H21.0007V16.5C21.0007 16.6989 20.9217 16.8897 20.781 17.0303C20.6404 17.171 20.4496 17.25 20.2507 17.25C20.0518 17.25 19.861 17.171 19.7204 17.0303C19.5797 16.8897 19.5007 16.6989 19.5007 16.5V15H18.0007C17.8018 15 17.611 14.921 17.4704 14.7803C17.3297 14.6397 17.2507 14.4489 17.2507 14.25C17.2507 14.0511 17.3297 13.8603 17.4704 13.7197C17.611 13.579 17.8018 13.5 18.0007 13.5H19.5007V12C19.5007 11.8011 19.5797 11.6103 19.7204 11.4697C19.861 11.329 20.0518 11.25 20.2507 11.25C20.4496 11.25 20.6404 11.329 20.781 11.4697C20.9217 11.6103 21.0007 11.8011 21.0007 12V13.5H22.5007C22.6996 13.5 22.8904 13.579 23.031 13.7197C23.1717 13.8603 23.2507 14.0511 23.2507 14.25ZM5.25071 6.75H6.75071V8.25C6.75071 8.44891 6.82973 8.63968 6.97038 8.78033C7.11103 8.92098 7.3018 9 7.50071 9C7.69962 9 7.89039 8.92098 8.03104 8.78033C8.17169 8.63968 8.25071 8.44891 8.25071 8.25V6.75H9.75071C9.94962 6.75 10.1404 6.67098 10.281 6.53033C10.4217 6.38968 10.5007 6.19891 10.5007 6C10.5007 5.80109 10.4217 5.61032 10.281 5.46967C10.1404 5.32902 9.94962 5.25 9.75071 5.25H8.25071V3.75C8.25071 3.55109 8.17169 3.36032 8.03104 3.21967C7.89039 3.07902 7.69962 3 7.50071 3C7.3018 3 7.11103 3.07902 6.97038 3.21967C6.82973 3.36032 6.75071 3.55109 6.75071 3.75V5.25H5.25071C5.0518 5.25 4.86103 5.32902 4.72038 5.46967C4.57973 5.61032 4.50071 5.80109 4.50071 6C4.50071 6.19891 4.57973 6.38968 4.72038 6.53033C4.86103 6.67098 5.0518 6.75 5.25071 6.75ZM17.2507 18H16.5007V17.25C16.5007 17.0511 16.4217 16.8603 16.281 16.7197C16.1404 16.579 15.9496 16.5 15.7507 16.5C15.5518 16.5 15.361 16.579 15.2204 16.7197C15.0797 16.8603 15.0007 17.0511 15.0007 17.25V18H14.2507C14.0518 18 13.861 18.079 13.7204 18.2197C13.5797 18.3603 13.5007 18.5511 13.5007 18.75C13.5007 18.9489 13.5797 19.1397 13.7204 19.2803C13.861 19.421 14.0518 19.5 14.2507 19.5H15.0007V20.25C15.0007 20.4489 15.0797 20.6397 15.2204 20.7803C15.361 20.921 15.5518 21 15.7507 21C15.9496 21 16.1404 20.921 16.281 20.7803C16.4217 20.6397 16.5007 20.4489 16.5007 20.25V19.5H17.2507C17.4496 19.5 17.6404 19.421 17.781 19.2803C17.9217 19.1397 18.0007 18.9489 18.0007 18.75C18.0007 18.5511 17.9217 18.3603 17.781 18.2197C17.6404 18.079 17.4496 18 17.2507 18ZM20.561 7.5L7.50071 20.5603C7.21943 20.8414 6.83805 20.9993 6.4404 20.9993C6.04274 20.9993 5.66136 20.8414 5.38009 20.5603L3.43946 18.6216C3.30014 18.4823 3.18962 18.3169 3.11421 18.1349C3.03881 17.9529 3 17.7578 3 17.5608C3 17.3638 3.03881 17.1687 3.11421 16.9867C3.18962 16.8047 3.30014 16.6393 3.43946 16.5L16.5007 3.43969C16.64 3.30036 16.8054 3.18984 16.9874 3.11444C17.1694 3.03904 17.3645 3.00023 17.5615 3.00023C17.7585 3.00023 17.9536 3.03904 18.1356 3.11444C18.3176 3.18984 18.483 3.30036 18.6223 3.43969L20.561 5.37844C20.7003 5.51773 20.8109 5.6831 20.8863 5.86511C20.9617 6.04713 21.0005 6.24221 21.0005 6.43922C21.0005 6.63623 20.9617 6.83131 20.8863 7.01332C20.8109 7.19533 20.7003 7.36071 20.561 7.5ZM19.5007 6.43969L17.561 4.5L14.561 7.5L16.5007 9.43969L19.5007 6.43969Z"
              fill="white"
            />
          </svg>
        </button>
      </div>

      <!-- Response -->
      <div class="">
      <p>Image: {{ role }}</p>
      <p>Name: {{ name }}</p>
      <p>Job Title: {{ role }}</p>
      <p>X: {{ twitter }}</p>
      <p>Linkedin: {{ linkedin }}</p>
      <p>Instagram: {{ instagram }}</p>
      <p>Brand Color: {{ color }}</p>
      </div>
    </form>
  </section>
</template>
