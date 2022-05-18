<template>
  <div class="space-y-24 py-24">
    <div class="container px-4 mx-auto space-y-16 pt-12">
      <div class="space-y-8">
        <div class="relative w-full">
          <span
              class="top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-900 opacity-30 font-grandis-bold lowercase text-center w-full hidden md:block lg:text-9xl text-8xl font-bold leading-tight absolute">
          comparateur</span>

          <h1 class="text-white font-grandis capitalize text-center w-full text-3xl md:text-5xl font-bold leading-tight relative z-10">
            Comparateur de <span
              class="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-600 font-grandis-bold">matériel</span>
          </h1>
        </div>
      </div>

      <div class="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-4">
        <div>
          <div class="rounded-xl p-8 space-y-4 bg-slate-900">
            <img src="@/images/Nvidia-GTX-1660-Super.jpg" alt="" class="rounded-xl w-full">
            <div class="w-full py-2">
              <div class="h-0.5 mx-auto w-full bg-lime-600"></div>
            </div>
            <div>
              <p><span class="font-bold">Marque: </span>
                <router-link class="hover:underline" :to="{name: 'singleBrand', params: {slug: 'gigabyte'}}">Gigabyte
                </router-link>
              </p>
              <p><span class="font-bold">Puce: </span>
                <router-link class="hover:underline" :to="{name: 'singlePuce', params: {slug: 'gtx-1660'}}">GTX 1660
                </router-link>
                (
                <router-link class="hover:underline" :to="{name: 'singleConstructor', params: {slug: 'nvidia'}}">
                  Nvidia
                </router-link>
                )
              </p>
              <p><span class="font-bold">Date de création: </span>17 avril 2021</p>
              <p><span class="font-bold">Fréquence OC/Base: </span>2500MHz/1900MHz</p>
              <p><span class="font-bold">Bande passante: </span>360Go/s</p>
              <p><span class="font-bold">Interface mémoire: </span>192 bit(s)</p>
              <p><span class="font-bold">Consommation: </span>125 W</p>
              <p><span class="font-bold">Hash moyen: </span>50MH/s</p>
              <p><span class="font-bold">Nombre de benchmarks: </span>1.021.360</p>
              <p><span class="font-bold">Prix: </span>250€</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "compare"
}
</script>

<style scoped>

</style>