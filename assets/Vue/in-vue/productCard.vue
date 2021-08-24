<template>
  <div class="w-full sm:w-1/2 md:w-1/2 xl:w-1/4 p-4 hover:shadow-lg transition duration-500">
    <div class="c-card block bg-card shadow-md hover:shadow-xl rounded-lg overflow-hidden">
      <a :href="`/product/${product.name}`" class="cursor-pointer product-card">
        <div class="relative pb-48 overflow-hidden">
          <img class="absolute inset-0 h-full w-full object-cover"
               :src="product.image.url"
               :alt="product.image.alt">
        </div>
        <div class="p-4 text-white">
          <h3 class="mt-2 mb-2 font-bold text-center w-full">{{ product.name }}</h3>
          <div class="mt-3 flex items-center">
            <span class="font-bold text-2xl text-center w-full">{{ product.price }} €</span>
          </div>
        </div>
      </a>
      <a :href="`/category/${product.category}`">
        <div class="p-4 border-t border-b border-kush-black text-md text-gray-700">
        <span class="flex items-center">
          <span class="text-gray-100 mx-auto">{{ product.category }}</span>
        </span>
        </div>
      </a>
    </div>
  </div>
</template>

<script>
export default {
  name: "productCard",
  props: {
    product: Object,
  }
}
</script>

<style scoped>

</style>
