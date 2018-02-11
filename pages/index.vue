<template>
  <main>
    <splashscreen />
    <start-service />
    <features />
    <tutorial />
    <bottom />
  </main>
</template>

<script>
import Bottom from '~/components/Footer'
import Features from '~/components/Features'
import Splashscreen from '~/components/Splashscreen'
import StartService from '~/components/StartService'
import Tutorial from '~/components/Tutorial'

export default {
  components: {
    Bottom,
    Features,
    Splashscreen,
    StartService,
    Tutorial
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

.colored {
  color: #B132E4;
}

.card-title {
  margin-bottom: 2rem;
}

.text {
  line-height: 1.5;
}
</style>
