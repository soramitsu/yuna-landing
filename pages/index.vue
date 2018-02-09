<template>
  <main>
    <splashscreen />
    <start-service />
    <features />
    <bottom />
  </main>
</template>

<script>
import Bottom from '~/components/Footer'
import Features from '~/components/Features'
import Splashscreen from '~/components/Splashscreen'
import StartService from '~/components/StartService'

export default {
  components: {
    Bottom,
    Features,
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
