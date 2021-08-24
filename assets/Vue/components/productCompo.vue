<!-- This example requires Tailwind CSS v2.0+ -->
<template>
  <div class="relative bg-kush-black overflow-hidden">
    <div class="w-full mx-auto">
      <div class="relative z-10 pb-8 bg-kush-black w-full">
        <main class="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
          <h1 class="tracking-tight font-extrabold text-5xl md:text-6xl">
            <span class="block text-kush xl:inline">{{ currentName }}</span>
          </h1>
        </main>
      </div>
    </div>
    <div class="w-full mx-auto">
      <div class="relative z-10 pb-8 bg-kush-black w-full">
        <main
            class="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28 md:flex md:space-x-8">
          <div class="w-full md:w-1/3 mb-12 md:mb-0">
            <figure class="zoom w-full h-auto" @mousemove="zoom($event)">
              <img src="../../images/background.png" :alt="currentName" class="w-full"/>
            </figure>
          </div>
          <div class="w-full md:w-2/3 text-kush space-y-4">
            <h2 class="tracking-tight font-extrabold text-2xl md:text-3xl">
              <span class="block xl:inline">{{ currentName }}</span>
            </h2>
            <p class="text-4xl md:text-5xl tracking-tight font-bold">
              9.65€
            </p>
            <p class="text-lg md:text-xl tracking-tight">
              En stock
            </p>
            <p class="text-md md:text-lg tracking-tight">
              Cette herbe est connue pour ses bienfaits. Elle se mange et elle se fume. Elle est douce et elle vous
              permettra de planer pour être tranquille dans les moments les plus compliqués.
            </p>
            <div class="flex">
              <div class="rounded-md shadow">
                <span @click="decreaseQuantity"
                      class="cursor-pointer hover:bg-gray-100 transition duration-100 bg-white w-12 flex items-center justify-center border border-transparent text-base font-medium rounded-l-md text-kush p-2 md:text-lg">
                  -
                </span>
              </div>
              <div class="rounded-md shadow">
                <input type="number" v-model="quantity"
                       class="bg-white w-24 flex items-center justify-center border border-transparent text-base font-medium text-kush p-2 md:text-lg">
              </div>
              <div class="rounded-md shadow">
                <span @click="increaseQuantity"
                      class="cursor-pointer hover:bg-gray-100 transition duration-100 bg-white w-12 flex items-center justify-center border border-transparent text-base font-medium rounded-r-md text-kush p-2 md:text-lg">
                  +
                </span>
              </div>
            </div>
            <div class="rounded-md shadow">
              <a href="/pack"
                 class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent transition duration-200 text-base font-medium rounded-md text-white bg-kush hover:bg-kush-dark md:py-4 md:text-lg md:px-10">
                Add to my pack
              </a>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'productCompo',
  components: {},
  data() {
    return {
      currentName: this.getCurrentName(),
      quantity: 1,
    };
  },
  methods: {
    zoom(e) {
      let zoomer = e.currentTarget;
      let offsetX;
      e.offsetX ? offsetX = e.offsetX : offsetX = e.touches[0].pageX
      let offsetY;
      e.offsetY ? offsetY = e.offsetY : offsetX = e.touches[0].pageX
      let x = offsetX / zoomer.offsetWidth * 100
      let y = offsetY / zoomer.offsetHeight * 100
      zoomer.style.backgroundPosition = x + '% ' + y + '%';
    },
    getCurrentName() {
      return window.slug;
    },
    decreaseQuantity() {
      this.quantity--;
    },
    increaseQuantity() {
      this.quantity++;
    },
  }
}
</script>
