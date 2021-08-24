<template>
  <main class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="sm:text-center lg:text-left">
      <div class="sm:flex sm:justify-center lg:justify-start">
        <productList :productsList="productsList"></productList>
      </div>
    </div>
  </main>
</template>

<script>
import productList from "../in-vue/productList";

export default {
  name: "products",
  components: {
    productList,
  },
  props: {
    limit: {
      type: Number,
      required: false,
      default: null,
    }
  },
  data() {
    return {
      productsList: [
        {
          name: 'Purple Punisher',
          category: 'MDMA',
          price: 9.00,
          image:
              {
                url: '../../images/background.png',
                alt: 'Purple Punisher image',
              },
        },
        {
          name: 'Purple Punisher',
          category: 'MDMA',
          price: 9.00,
          image:
              {
                url: '../../images/background.png',
                alt: 'Purple Punisher image',
              },
        },
        {
          name: 'Purple Punisher',
          category: 'MDMA',
          price: 9.00,
          image:
              {
                url: '../../images/background.png',
                alt: 'Purple Punisher image',
              },
        },
        {
          name: 'Purple Punisher',
          category: 'MDMA',
          price: 9.00,
          image:
              {
                url: '../../images/background.png',
                alt: 'Purple Punisher image',
              },
        },
      ]
    }
  }
}
</script>

<style scoped>

</style>
