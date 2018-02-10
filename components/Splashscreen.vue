<template>
  <section class="wrapper">
    <div class="container">
      <div class="row center-xs">
        <div class="col-xs-12">
          <img src="~/assets/Splashscreen/yuna-logo.svg" class="logo" />
        </div>
      </div>
      <div class="row middle-md center-md">
        <div class="col-xs-12 col-md-5 col-lg-4">
          <div class="left">
            <h2 class="title">CONNECTING+<br/>IDENTITY</h2>
            <div class="info">
              <p>YUNA will prove you are yourself.</p>
              <p>It can help startdash when you want to use a service</p>
            </div>
            <store-buttons />
          </div>
        </div>
        <div class="hidden-xs hidden-sm col-md-offset-1 col-md-4 col-lg-3 col-xl-2">
          <img src="~/assets/Splashscreen/phone-mock.svg" />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import StoreButtons from '~/components/common/StoreButtons.vue'

export default {
  components: {
    StoreButtons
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
    display: flex;
    align-items: center;
  }
}

.logo {
  width: 8rem;
  margin-bottom: 4rem;
}

@media screen and (min-width: 48rem) {
  .logo {
    width: 4rem;
    margin-bottom: 3rem;
  }
}

.info {
  margin-top: 2rem;
  margin-bottom: 2.125rem;
  line-height: 1.5rem;
}

.title {
  color: #B132E4;
  line-height: 1;
}

.left {
  text-align: left;
}
</style>
