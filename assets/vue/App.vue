<template>
  <navbar/>
  <router-view v-slot="{ Component }">
    <transition name="fade">
      <component :is="Component" :key="$route.path"/>
    </transition>
  </router-view>
  <footer-layout/>
</template>

<script>
import Navbar from "./layouts/navbar";
import FooterLayout from "./layouts/footerLayout";

export default {
  name: "App",
  components: {FooterLayout, Navbar}
}
</script>