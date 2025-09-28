<template>
  <footer class="bg-gray-100 dark:bg-gray-900 mt-5 footer">
    <div class="mx-auto max-w-screen-xl px-4 pt-2 pb-8 sm:px-6 lg:px-8">
     
        <!-- <form class="mt-6">
          <div class="relative max-w-lg">
            <label class="sr-only" for="email"> Email </label>
  
            <input
              class="w-full rounded-full border-gray-200 bg-gray-100 p-4 pe-32 text-sm font-medium dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              id="email"
              type="email"
              placeholder="john@doe.com"
            />
  
            <button
              class="absolute end-1 top-1/2 -translate-y-1/2 rounded-full bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Subscribe
            </button>
          </div>
        </form>
      </div> -->
  
      <div class="mt-6  pt-2 dark:border-gray-800">
        <p class="text-center text-xs/relaxed text-gray-600 dark:text-gray-400">
          © Company 2025. All rights reserved.
  
          <br />
  
          Created by
            <a
            href="#"
            class="text-gray-700 underline transition hover:text-gray-700/75 dark:text-white dark:hover:text-white/75"
            >Carmelle,</a
          >
          <a
            href="#"
            class="text-gray-700 mx-2 underline transition hover:text-gray-700/75 dark:text-white dark:hover:text-white/75"
            >Gael</a
          >
          and
          <a
            href="#"
            class="text-gray-700 underline transition hover:text-gray-700/75 dark:text-white dark:hover:text-white/75"
            >Neverly</a
          >.
        </p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "FooTer",
};
</script>
<style>
.footer {margin-top: 15%;}
</style>