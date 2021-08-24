<template>
  <navbar/>
  <product-compo/>
</template>

<script>
import navbar from "../components/navbar";
import productCompo from "../components/productCompo";

export default {
  name: "packPage",
  components: {
    navbar,
    productCompo,
  }
}
</script>

<style scoped>

</style>
