<template>
  <div class="container mx-auto">
    <div class="flex flex-wrap -mx-4">
      <productCard
          v-for:="(product, i) in productsList"
          :v-key="i"
          :product="product"
      />
    </div>
  </div>
</template>

<script>
import productCard from "./productCard";

export default {
  name: "productList",
  components: {
    productCard,
  },
  props: {
    productsList: {
      type: Array,
      required: true
    }
  }
}
</script>

<style scoped>

</style>
