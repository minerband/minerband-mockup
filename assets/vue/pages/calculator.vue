<template>
  <navbar/>
  <div class="container px-3 mx-auto flex flex-wrap flex-col md:flex-row items-center">
    <h1 class="pt-24 md:pt-48 text-center w-full md:text-left text-6xl md:text-7xl font-bold leading-tight">
      Calculateur de <span class="text-minerband-cyan">hash</span>
    </h1>
    <section class="py-24 flex mx-auto">
      <div
          class="bg-white text-minerband rounded-full w-72 h-72 md:w-96 md:h-96 flex relative transition duration-500 shadow-minerband">
        <div class="block m-auto">
          <input
              class="outline-none block text-center text-8xl md:text-9xl this-bold w-full bg-opacity-0 bg-transparent border-none"
              type="text"
              v-model="hash"
              placeholder="0"
          >

          <select class="block text-center m-auto text-3xl md:text-4xl bg-transparent border-none outline-none">
            <option class="text-lg">H/s</option>
            <option class="text-lg">kH/s</option>
            <option class="text-lg">MH/s</option>
            <option class="text-lg">GH/s</option>
          </select>
        </div>
      </div>
    </section>
  </div>
  <footer-layout/>
</template>

<script>
import navbar from "../layouts/navbar";
import footerLayout from "../layouts/footerLayout";

export default {
  name: "calculator",
  components: {
    navbar,
    footerLayout,
  },
  data() {
    return {
      hash: 0,
    }
  },
}
</script>

<style scoped>

</style>
