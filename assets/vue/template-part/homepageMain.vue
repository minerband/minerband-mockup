<template>
  <div class="pt-24" id="first-section">
    <div class="container px-3 mx-auto flex flex-wrap flex-col md:flex-row items-center">
      <div class="flex flex-col w-full md:w-1/2 justify-center items-start text-center md:text-left space-y-8">
        <h1 class="text-white font-grandis capitalize text-center w-full md:text-left text-5xl md:text-7xl font-bold leading-tight">
          Calculez la rentabilité de <span class="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-600 font-grandis-bold">votre PC !</span>
        </h1>
        <p class="leading-normal text-lg text-gray-500">
          Venez découvrir le logiciel vous permettant de connaître et calculer la rentabilité de votre machine. Disponible sur toutes les plateformes !
        </p>
        <div class="space-y-4 md:space-x-0 md:space-x-4 pt-5 block">
          <router-link to="hash.html"
                       class="mx-auto lg:mx-0 hover:underline bg-white text-gray-800 font-bold rounded-full py-5 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300">
            <div class="inline-flex items-baseline space-x-2">
              <DownloadIcon class="h-6 self-center"/>
              <span>Télécharger l'application</span>
            </div>
          </router-link>
          <router-link to="hash.html"
                       class="mx-auto lg:mx-0 hover:underline border-white border text-white hover:text-gray-800 hover:bg-white font-bold rounded-full py-5 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300">
            <span>Calculer votre hash</span>
          </router-link>
        </div>
      </div>
      <!--Right Col-->
      <div class="w-full md:w-1/2 py-6 text-center">
        <img class="w-full z-50" src="@/images/cryptomining.svg"
             alt="Cartes graphiques minant du Bitcoin"/>
      </div>
    </div>
  </div>
</template>

<script>
import {DownloadIcon} from '@heroicons/vue/outline'

export default {
  name: "homepageMain",
  components: {
    DownloadIcon
  }
}
</script>

<style scoped>

</style>
