<!-- This example requires Tailwind CSS v2.0+ -->
<template>
  <div class="relative bg-kush-black overflow-hidden">
    <div class="max-w-7xl mx-auto">
      <div class="relative z-10 bg-kush-black lg:max-w-2xl lg:w-full">
        <svg
            class="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white transform translate-x-1/2 fill-current text-kush-black"
            viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="50,0 100,0 50,100 0,100"/>
        </svg>

        <div class="flex">
        </div>

        <main class="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
          <div class="sm:text-center lg:text-left pb-16 md:pb-20 lg:pb-28 xl:pb-32">
            <h1 class="tracking-tight font-extrabold text-5xl md:text-6xl">
              <span class="block text-kush-dark xl:inline">Jugg the </span><br class="hidden xl:block">
              <span class="sr-only">Kush</span>
              <span class="block text-kush xl:inline" id="typewriter">{{ items[0] }}</span>
            </h1>
            <p class="mt-3 text-base text-kush sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              Jugg your pack with JuggTheKush. Your favorite deep online drug buying platform. New kind of drugs are
              available here, you can order safely here thanks to the Tor encryption.
            </p>
            <div class="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
              <div class="rounded-md shadow">
                <a href="/pack"
                   class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent transition duration-200 text-base font-medium rounded-md text-white bg-kush hover:bg-kush-dark md:py-4 md:text-lg md:px-10">
                  Get my pack
                </a>
              </div>
            </div>
          </div>
          <h2 class="tracking-tight font-extrabold text-4xl md:text-5xl pb-8">
            <span class="block text-kush-dark xl:inline">New products</span>
          </h2>
        </main>
      </div>
    </div>
  </div>
</template>

<script>
import Typewriter from 'typewriter-effect/dist/core';

export default {
  name: 'homepageCompo',
  data() {
    return {
      items: [
        'Kush',
        'Pack',
        'MDMA',
        'Ketamine',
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
