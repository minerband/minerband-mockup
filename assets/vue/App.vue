<template>
  <div>
  </div>
  <router-view v-slot="{ Component }">
    <transition name="fade">
      <component :is="Component" :key="$route.path"/>
    </transition>
  </router-view>
</template>

<script>
export default {
  name: "App"
}
</script>

}
</script>