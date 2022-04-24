<template>
  <div class="bg-minerband-dark">
    <navbar/>
    <div class="space-y-24 py-24">
      <homepage-main/>
      <homepage-softwares/>
      <homepage-actus/>
      <contact/>
    </div>
    <footer-layout/>
  </div>
</template>

<script>
import navbar from "../layouts/navbar";
import homepageMain from "../template-part/homepageMain";
import homepageSoftwares from "../template-part/homepageSoftwares";
import homepageActus from "../template-part/homepageActus";
import footerLayout from "../layouts/footerLayout";
import Contact from "../template-part/contact";

export default {
  name: "homepage",
  components: {
    Contact,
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
