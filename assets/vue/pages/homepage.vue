<template>
  <div class="bg-minerband-dark">
    <navbar/>
    <div class="space-y-24 py-24">
      <homepage-main/>
      <homepage-softwares/>
      <homepage-actus/>
    </div>
    <!--    <section class="container mx-auto text-center py-6 mb-12">-->
    <!--      <h2 class="w-full my-2 text-5xl font-bold leading-tight text-center text-white">-->
    <!--        Un problème ?-->
    <!--      </h2>-->
    <!--      <div class="w-full mb-4">-->
    <!--        <div class="h-1 mx-auto bg-white w-1/6 opacity-25 my-0 py-0 rounded-t"></div>-->
    <!--      </div>-->
    <!--      <h3 class="my-4 text-3xl leading-tight">-->
    <!--        Nous tenons compte de tous les messages que vous nous envoyez !-->
    <!--      </h3>-->
    <!--      <router-link to="contact.html">-->
    <!--        <button-->
    <!--            class="mx-auto lg:mx-0 hover:underline bg-white text-gray-800 font-bold rounded-full my-6 py-4 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out">-->
    <!--          Nous contacter-->
    <!--        </button>-->
    <!--      </router-link>-->
    <!--    </section>-->
    <!--  </section>-->
    <footer-layout/>
  </div>
</template>

<script>
import navbar from "../layouts/navbar";
import homepageMain from "../template-part/homepageMain";
import homepageSoftwares from "../template-part/homepageSoftwares";
import homepageActus from "../template-part/homepageActus";
import footerLayout from "../layouts/footerLayout";

export default {
  name: "homepage",
  components: {
    navbar,
    homepageMain,
    homepageSoftwares,
    homepageActus,
    footerLayout,
  }
}
</script>

<style scoped>

</style>
