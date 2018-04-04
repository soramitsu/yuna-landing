<template>
  <section id="top" class="wrapper">
    <div class="container">
      <div class="row center-xs">
        <div class="col-xs-12">
          <img src="~/assets/Splashscreen/yuna-logo.svg" class="logo" />
        </div>
      </div>
      <div class="row middle-sm center-xs">
        <div class="col-xs-12 col-sm-7 col-md-5 col-lg-4">
          <div class="left">
            <div class="info-container">
              <h2 class="title gradient connectingidentity">CONNECTING+<br/>IDENTITY</h2>
              <div class="info">
                <p v-for="p in $t('splashscreen.description')" :key="p">{{ p }}</p>
              </div>
              <store-buttons />
            </div>
          </div>
        </div>
        <div class="hidden-xs col-sm-offset-1 col-sm-4 col-md-4 col-lg-3 col-xl-2">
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
                :paginationPadding="5"
                :paginationSize="5"
                :navigationEnabled="false"
                :autoplayHoverPause="true"
                :paginationActiveColor="'#FFE17F'">
                  <slide class="slide" v-for="image in screenshots" :key="image">
                    <img :src="'/images/Screenshots/' + locale + '/' + image" class="phone-screenshot" />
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
import { mapState } from 'vuex'
import StoreButtons from '~/components/common/StoreButtons.vue'

export default {
  components: {
    StoreButtons
  },
  data () {
    return {
      showCarousel: false,
      screenshots: ['00_splash.png', '01_email.png', '03_home_icon.png', '04_id_card.png', '05_photo_selfie.png']
    }
  },
  computed: mapState([
    'locale'
  ]),
  mounted () {
    this.showCarousel = true
  }
}
</script>

<style scoped>
.wrapper {
  padding: 6rem 1rem 2rem 1rem;
}

@media screen and (min-width: 48rem) {
  .wrapper {
    display: flex;
    align-items: center;
    padding: 0;
    min-height: 100vh;
  }
}

.logo {
  margin-bottom: 4rem;
  width: 8rem;
  pointer-events: none;
}

@media screen and (min-width: 36rem) {
  .logo {
    margin-bottom: 2rem;
    width: 5rem;
  }
}

@media screen and (min-width: 48rem) {
  .logo {
    margin-bottom: 1rem;
    width: 4rem;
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
  width: 7rem;
}

@media screen and (min-width: 48rem) {
  .phone-mock-wrapper {
    width: 10.25rem;
  }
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
  position: relative;
  z-index: 1;
  width: 100%;
  pointer-events: none;
}

.phone-screen {
  position: absolute;
  top: 11.6%;
  left: 7%;
  z-index: 0;
  width: 86.5%;
  height: 76%;
}

.phone-screen.placeholder {
  z-index: -2;
  /* background: url("~/assets/Splashscreen/yuna-logo.svg") no-repeat; */
  background-color: white;
  background-position: center;
  background-size: 50%;
}

.phone-screenshot {
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* Padding to move pagination a little */
.slide {
  padding-bottom: .75rem;
}

@media screen and (min-width: 48rem) {
  .slide {
    padding-bottom: 1.5rem;
  }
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

.left {
  text-align: center;
}

@media screen and (min-width: 36rem) {
  .left {
    text-align: left;
  }
}

.connectingidentity {
  font-size: 36px;
}

@media screen and (min-width: 48rem) {
  .connectingidentity {
    font-size: 50px;
  }
}

.info-container {
  text-align: left;
  display: inline-block;
  max-width: 280px;
}

@media screen and (min-width: 36rem) {
  .info-container {
    text-align: left;
    display: block;
    max-width: initial;
  }
}
</style>
