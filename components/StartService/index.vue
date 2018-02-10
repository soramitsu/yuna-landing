<template>
  <section>
    <div class="wrapper">
      <div class="container">
        <div class="row">
          <div class="col-xs-12 col-md-offset-1 col-md-5 col-lg-4">
            <h2 class="subtitle">Start service smoothly</h2>
            <div class="info">
              <p>YUNA releases you from the troublesome service registration.</p>
            </div>
            <img src="~/assets/StartService/registration.svg" class="registration" />
          </div>
        </div>
      </div>
    </div>
    <background />
  </section>
</template>

<script>
import Background from '~/components/StartService/Background.vue'

export default {
  components: {
    Background
  }
}
</script>

<style scoped>
.wrapper {
  padding: 4rem 1rem;
}

@media screen and (min-width: 48rem) {
  .wrapper {
    padding: 0;
    min-height: 100vh;
  }
}

.info {
  margin-top: 1rem;
  margin-bottom: 1rem;
  line-height: 1.5rem;
}

.registration {
  max-width: 280px;
  pointer-events: none;
}
</style>
