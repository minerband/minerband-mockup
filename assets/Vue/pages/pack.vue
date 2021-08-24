<template>
  <navbar/>
  <pack-compo/>
  <products/>
</template>

<script>
import navbar from "../components/navbar";
import packCompo from "../components/packCompo";
import products from "../components/products";

export default {
  name: "packPage",
  components: {
    navbar,
    packCompo,
    products,
  }
}
</script>

<style scoped>

</style>
