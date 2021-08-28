<template>
  <navbar/>
  <div class="container px-3 mx-auto flex flex-wrap flex-col md:flex-row items-center h-screen">
    <div class="m-auto">
      <div class="bg-white text-minerband rounded-full w-96 h-96 flex relative transition duration-500 shadow-minerband">
        <div class="block m-auto">
          <input class="outline-none block text-center text-9xl this-bold w-full bg-opacity-0 bg-transparent border-none"
                 type="text"
                 v-model="hash"
                 placeholder="0"
          >

          <select class="block text-center m-auto text-4xl">
            <option class="text-lg">H/s</option>
            <option class="text-lg">kH/s</option>
            <option class="text-lg">MH/s</option>
            <option class="text-lg">GH/s</option>
          </select>
        </div>
      </div>
    </div>
  </div>
  <footer-layout/>
</template>

<script>
import navbar from "../layouts/navbar";
import footerLayout from "../layouts/footerLayout";

export default {
  name: "hash",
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
