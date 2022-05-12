<template>
  <div class="space-y-24 py-24">
    <div class="container px-4 mx-auto space-y-16 pt-12">
      <div class="space-y-8">
        <div class="relative w-full">
          <span
              class="top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-900 opacity-30 font-grandis-bold lowercase text-center w-full hidden md:block lg:text-9xl text-8xl font-bold leading-tight absolute">
          marques</span>

          <h1 class="text-white font-grandis capitalize text-center w-full text-3xl md:text-5xl font-bold leading-tight relative z-10">
            <span class="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-600 font-grandis-bold">{{
                $route.params.slug
              }}</span>
          </h1>
        </div>
      </div>

      <div class="w-full grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <div class="rounded-xl p-4 md:p-8 space-y-4 bg-slate-900 shadow-lg shadow-lime-900">
            <img src="@/images/Nvidia_(logo).svg.png" alt="" class="rounded-xl">
            <div class="w-full py-2">
              <div class="h-0.5 mx-auto w-64 my-0 py-0 bg-lime-600"></div>
            </div>
            <h2 class="text-white capitalize text-center w-full text-xl md:text-2xl font-bold leading-tight">
              Nvidia
            </h2>
          </div>
        </div>
        <div class="md:col-span-3">
          <div class="rounded-xl p-4 md:p-8 space-y-4 bg-white bg-opacity-20">d</div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "singleBrand"
}
</script>

<style scoped>

</style>