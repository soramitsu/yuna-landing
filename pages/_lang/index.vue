<template>
  <main>
    <top />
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
import Top from '~/components/Header'
import Splashscreen from '~/components/Splashscreen'
import StartService from '~/components/StartService'
import Tutorial from '~/components/Tutorial'

export default {
  components: {
    Bottom,
    Features,
    Top,
    Splashscreen,
    StartService,
    Tutorial
  }
}
</script>

<style>


.title {
  font-size: 28px;
  font-weight: 800;
}

@media screen and (min-width: 48rem) {
  .title {
    font-size: 2.25rem;
  }
}

.subtitle {
  font-size: 1.25rem;
  font-weight: 700;
}

@media screen and (min-width: 48rem) {
  .subtitle {
    font-size: 1.75rem;
  }
}
.colored {
  color: #B132E4;
}

.gradient {
  display: inline-block;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent !important;
  background-image: linear-gradient(to right, #ad23e2, #db22e2);
}

.gradient-reverse {
  display: inline-block;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  background-image: linear-gradient(to right, #db22e2, #ad23e2);
}

.card-title {
  margin-bottom: 2rem;
}

.text {
  line-height: 1.5;
}
</style>
