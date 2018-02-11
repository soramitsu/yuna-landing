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
          <div class="phone-mock-wrapper">
            <img class="phone-mock" src="~/assets/Splashscreen/phone-mock.svg" />
            <div class="phone-screen">
              <div v-if="showCarousel">
                <carousel 
                :autoplay="true"
                :autoplayTimeout="8000"
                :loop="true"
                :perPage="1" 
                :paginationEnabled="true"
                :navigationEnabled="false"
                :autoplayHoverPause="true"
                :paginationActiveColor="'#FFE180'">
                  <slide class="slide">
                    <img src="/images/screenshot-1.jpg" class="phone-screenshot" />
                  </slide>
                  <slide class="slide">
                    <img src="/images/screenshot-2.jpg" class="phone-screenshot" />
                  </slide>                  
                  <slide class="slide">
                    <img src="/images/screenshot-3.jpg" class="phone-screenshot" />
                  </slide>
                </carousel>
              </div>
            </div>
            <div class="phone-screen placeholder" />
          </div>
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
  },
  data () {
    return {
      showCarousel: false
    }
  },
  mounted () {
    this.showCarousel = true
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
    margin-bottom: 1rem;
  }
}

@media screen and (min-width: 62rem) {
  .logo {
    margin-bottom: 2rem;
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

.phone-mock-wrapper {
  position: relative;
  width: 10.25rem;
}

@media screen and (min-width: 62rem) {
  .phone-mock-wrapper {
    width: 12rem;
  }
}

@media screen and (min-width: 75rem) {
  .phone-mock-wrapper {
    width: 14rem;
  }
}

.phone-mock {
  width: 100%;
  position: relative;
  z-index: 1;
  pointer-events: none;
}

.phone-screen {
  position: absolute;
  z-index: 0;
  top: 11.6%;
  left: 7%;
  width: 86.5%;
  height: 76%;
}

.phone-screen.placeholder {
  z-index: -2;
  background: url("~/assets/Splashscreen/yuna-logo.svg") no-repeat;
  background-color: white;
  background-position: center;
  background-size: 50%;
}

.phone-screenshot {
  height: 100%;
  width: 100%;
}

/* Padding to move pagination a little */
.slide {
  padding-bottom: 1.5rem;
}

@media screen and (min-width: 62rem) {
  .slide {
    padding-bottom: 2rem;
  }
}

@media screen and (min-width: 75rem) {
  .slide {
    padding-bottom: 2.5rem;
  }
}
</style>
