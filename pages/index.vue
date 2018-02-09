<template>
  <main>
    <splashscreen />
    <start-service />
    <bottom />
  </main>
</template>

<script>
import Splashscreen from '~/components/Splashscreen.vue'
import StartService from '~/components/StartService'
import Bottom from '~/components/Footer'

export default {
  components: {
    Splashscreen,
    StartService,
    Bottom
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
