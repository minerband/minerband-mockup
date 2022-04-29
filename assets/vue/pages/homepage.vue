<template>
  <div class="space-y-24 py-24">
    <homepage-main/>
    <homepage-softwares/>
    <homepage-actus/>
    <contact/>
  </div>
</template>

<script>
import homepageMain from "../template-part/homepageMain";
import homepageSoftwares from "../template-part/homepageSoftwares";
import homepageActus from "../template-part/homepageActus";
import Contact from "../template-part/contactPart";

export default {
  name: "homepage",
  components: {
    Contact,
    homepageMain,
    homepageSoftwares,
    homepageActus,
  }
}
</script>

<style scoped>

</style>
