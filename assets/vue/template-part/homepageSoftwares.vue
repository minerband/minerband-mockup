<template>
  <section class="bg-white border-b py-8">
    <div class="container max-w-5xl mx-auto m-8">
      <h2 class="w-full my-2 text-5xl font-bold leading-tight text-center text-gray-800">
        Calculatrice <span class="text-minerband-cyan">hash</span>
      </h2>
      <div class="w-full mb-4">
        <div class="h-1 mx-auto gradient w-64 opacity-25 my-0 py-0 rounded-t"></div>
      </div>
      <div class="flex flex-wrap">
        <div class="w-5/6 sm:w-1/2 p-6">
          <h3 class="text-3xl text-gray-800 font-bold leading-none mb-3">
            Vérifiez
          </h3>
          <p class="text-gray-600 mb-8">
            Vérifiez les gains potentiels de votre matériel grâce à notre calculateur de hash mis à jour en
            temps réel
          </p>
          <router-link to="hash.html"
             class="bg-minerband text-white mx-auto lg:mx-0 hover:underline font-bold rounded-full my-6 py-4 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out">
            Calculer votre hash
          </router-link>
        </div>
        <div class="w-full sm:w-1/2 p-6">
          <img src="@/images/undraw_Calculator_0evy.svg" alt="Calculatrice">
        </div>
      </div>
      <div class="flex flex-wrap flex-col-reverse sm:flex-row">
        <div class="w-full sm:w-1/2 p-6 mt-6">
          <img src="@/images/undraw_split_testing_l1uw.svg" alt="Comparaison">
        </div>
        <div class="w-full sm:w-1/2 p-6 mt-6">
          <div class="align-middle">
            <h3 class="text-3xl text-gray-800 font-bold leading-none mb-3">
              Comparez
            </h3>
            <p class="text-gray-600 mb-8">
              Comparez les gains potentiels de votre matériel avec d'autres composants
            </p>
            <router-link to="comparer.html"
               class="bg-minerband text-white mx-auto lg:mx-0 hover:underline font-bold rounded-full my-6 py-4 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out">
              Comparez votre matériel
            </router-link>
          </div>
        </div>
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
