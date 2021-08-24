<!-- This example requires Tailwind CSS v2.0+ -->
<template>
  <div class="relative bg-kush-black overflow-hidden">
    <div class="w-full mx-auto">
      <div class="relative z-10 pb-8 bg-kush-black w-full">
        <main class="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
          <h1 class="tracking-tight font-extrabold text-5xl md:text-6xl">
            <span class="block text-kush-dark xl:inline">Make your </span>
            <span class="sr-only">pack</span>
            <span class="block text-kush xl:inline" id="typewriter">{{ items[0] }}</span>
          </h1>
        </main>
      </div>
    </div>
  </div>
</template>

<script>
import Typewriter from 'typewriter-effect/dist/core';

export default {
  name: 'packCompo',
  data() {
    return {
      items: [
        'pack',
        'drug',
        'cart',
      ],
    }
  },
  mounted() {
    new Typewriter('#typewriter', {
      strings: this.items,
      autoStart: true,
      loop: true,
      pauseFor: 3000,
    });
  },
}
</script>
