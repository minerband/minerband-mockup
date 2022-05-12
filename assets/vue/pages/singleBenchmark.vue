<template>
  <div class="space-y-24 py-24">
    <div class="container px-4 mx-auto space-y-16 pt-12">
      <div class="space-y-8">
        <div class="relative w-full">
          <span
              class="top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-900 opacity-30 font-grandis-bold lowercase text-center w-full hidden md:block lg:text-9xl text-8xl font-bold leading-tight absolute">
          benchmark</span>

          <h1 class="text-white font-grandis capitalize text-center w-full text-3xl md:text-5xl font-bold leading-tight relative z-10">
            Benchmark: <span
              class="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-600 font-grandis-bold">{{
              $route.params.id
            }}</span>
          </h1>
        </div>
      </div>

      <div class="w-full grid grid-cols-4 gap-4">
      <div class="col-span-1">d</div>
      <div class="col-span-2">d</div>
      <div class="col-span-1">d</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "singleBenchmark"
}
</script>

<style scoped>

</style>