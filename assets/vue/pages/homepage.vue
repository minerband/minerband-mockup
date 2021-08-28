<template>
  <navbar/>
  <homepage-main/>
  <homepage-softwares/>
  <homepage-actus/>
  <footer-layout/>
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
