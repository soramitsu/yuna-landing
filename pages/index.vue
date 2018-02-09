<template>
  <main>
    <splashscreen />
    <start-service />
  </main>
</template>

<script>
import Splashscreen from '~/components/Splashscreen.vue'
import StartService from '~/components/StartService'

export default {
  components: {
    Splashscreen,
    StartService
  }
}
</script>

<style>
.title {
  font-size: 2.25rem;
  font-weight: 800;
}

.subtitle {
  font-size: 1.75rem;
  font-weight: 700;
}
</style>
