<template>
  <header class="fixed w-full header">
    <!-- 1 barre -->
    <div class="flex justify-between p-2 bg-white items-center px-5">
      <div class="md:flex justify-start items-center gap-3">
        <svg
          class="fill-current text-blue-800 h-8 mr-2"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 50 50"
        >
          <path
            d="M41 4H9C6.24 4 4 6.24 4 9v32c0 2.76 2.24 5 5 5h32c2.76 0 5-2.24 5-5V9c0-2.76-2.24-5-5-5zM21 36c0 1.1-.9 2-2 2h-7c-1.1 0-2-.9-2-2V12c0-1.1.9-2 2-2h7c1.1 0 2 .9 2 2v24zm19-12c0 1.1-.9 2-2 2h-7c-1.1 0-2-.9-2-2V12c0-1.1.9-2 2-2h7c1.1 0 2 .9 2 2v12z"
          />
        </svg>
        <p class="bg-blue-light rounded p-2 font-bold text-blue-800 text-lg font-bold mr-2 flex">
          Trello
        </p>
      </div>

      <!-- Search  -->
      <div class="flex-1 flex justify-center">
        <div class="relative flex items-center w-full max-w-lg text-white">
          <input
            type="search"
            class="block w-full rounded-l-md border-0 bg-blue-100 px-4 py-2 outline-none focus:ring-2"
            placeholder="Search"
          />
          <button
            class="rounded-r-md bg-blue-800 px-5 py-3 text-xs font-medium text-white hover:bg-blue-900 focus:outline-none"
            type="button"
            id="search-button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="h-5 w-5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- 2 barre -->
    <!-- rgb(191, 172, 152); -->
    <div class="bg-blue-800">
      <div class="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <div class="md:flex md:items-center md:gap-12">
            <h5 class="text-white font-bold text-base">MVVM_TWP</h5>
            <a class="flex text-white" href="#">
              <svg
                class="fill-current text-white h-8 mr-2"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 50 50"
              >
                <path
                  d="M41 4H9C6.24 4 4 6.24 4 9v32c0 2.76 2.24 5 5 5h32c2.76 0 5-2.24 5-5V9c0-2.76-2.24-5-5-5zM21 36c0 1.1-.9 2-2 2h-7c-1.1 0-2-.9-2-2V12c0-1.1.9-2 2-2h7c1.1 0 2 .9 2 2v24zm19-12c0 1.1-.9 2-2 2h-7c-1.1 0-2-.9-2-2V12c0-1.1.9-2 2-2h7c1.1 0 2 .9 2 2v12z"
                />
              </svg>
            </a>
          </div>

          <div class="flex items-center gap-4">
            <div class="block md:hidden">
              <button
                class="rounded-sm bg-gray-100 p-2 text-gray-600 transition hover:text-gray-600/75"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'NavBar',
}
</script>

<style>
.header {
  top: 0;
}
</style>
