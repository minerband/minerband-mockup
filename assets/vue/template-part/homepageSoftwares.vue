<template>
  <section class="border-b py-24">
    <div class="container max-w-5xl mx-auto m-8">
      <h2 class="sr-only">Nos applications</h2>
      <div class="grid grid-cols-3 gap-3 grid-flow-col auto-cols-min">
        <router-link to="calculator" class="bg-gray-900 rounded-xl p-4 transform hover:-translate-y-2 duration-200">
          <div class="grid grid-cols-3 gap-4">
            <img src="@/images/undraw_Calculator_0evy.svg" alt="Calculatrice" class="w-full">
            <div class="block col-span-2 space-y-2">
              <h3 class="text-white font-grandis uppercase text-center w-full md:text-left text-lg font-bold leading-tight">
                Calculatrice de hash</h3>
              <p class="leading-tight text-md text-gray-500">Vérifiez la rentabilité de votre matériel</p>
            </div>
          </div>
        </router-link>
        <router-link to="download" class="transform -translate-y-3 hover:-translate-y-5 duration-200">
          <div class="bg-gradient-to-br from-blue-400 to-indigo-600 p-4 rounded-xl grid grid-cols-2 gap-4">
            <img src="@/images/undraw_progressive_app_m-9-ms.svg" alt="Application" class="w-full transform -translate-y-10">
            <div class="block space-y-2">
              <h3 class="text-minerband-dark font-grandis uppercase text-center w-full md:text-left text-lg font-bold leading-tight">
                Application</h3>
              <p class="leading-tight text-md text-gray-800">Téléchargez notre application</p>
            </div>
          </div>
        </router-link>
        <router-link to="compare" class="bg-gray-900 rounded-xl p-4 transform hover:-translate-y-2 duration-200">
          <div class="grid grid-cols-3 gap-4">
            <img src="@/images/undraw_split_testing_l1uw.svg" alt="Comparaison" class="w-full">
            <div class="block col-span-2 space-y-2">
              <h3 class="text-white font-grandis uppercase text-center w-full md:text-left text-lg font-bold leading-tight">
                Comparateur de matériel</h3>
              <p class="leading-tight text-md text-gray-500">Comparez la rentabilité et la puissance de votre
                matériel</p>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "homepageSoftwares"
}
</script>

<style scoped>

</style>
