<template>
  <navbar/>
  <homepage-compo/>
  <products :limit="4"/>
</template>

<script>
import navbar from "../components/navbar";
import homepageCompo from "../components/homepageCompo";
import products from "../components/products";

export default {
  name: "homepage",
  components: {
    navbar,
    homepageCompo,
    products,
  }
}
</script>

<style scoped>

</style>
