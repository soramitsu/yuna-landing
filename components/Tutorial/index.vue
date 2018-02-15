<template>
  <section>
    <div class="wrapper">
      <div class="container">
        <div class="row center-sm">
          <div class="col-xs-12">
            <h2 class="title">HOW TO USE</h2>
            <h3>YUNA iOS / Android</h3>
          </div>
        </div>
      </div>
      <div v-if="showCarousel" class="carousel">
        <carousel 
        :perPage="1" 
        :paginationEnabled="true"
        :navigationEnabled="false"
        :autoplayHoverPause="true"
        :paginationActiveColor="'#B132E4'"
        ref="tutorial_carousel">
          <slide class="slide">
            <div class="container large-mobile">
                <div class="row middle-sm center-md">
                  <div class="col-xs-12 col-sm-3 col-md-3 col-lg-2">
                    <figure class="tutorial-image-wrapper">
                      <img src="~/assets/Tutorial/tutorial-1.svg" class="tutorial-image">
                    </figure>
                  </div>
                  <div class="col-xs-12 first-xs last-sm col-sm-8 col-sm-offset-1 col-md-8 col-lg-6 col-xl-5">
                    <div class="card">
                      <p class="subtitle number colored hidden-xs">01</p>
                      <h3 class="subtitle card-title">You enter information only once</h3>
                      <p class="text">Let's register your information with YUNA. Information is stored only on your terminal. It will not be transmitted outside without your permission</p>
                    </div>
                  </div>
                </div>
            </div>
          </slide>
          <slide class="slide">
            <div class="container large-mobile">
                <div class="row middle-sm center-md">
                  <div class="col-xs-12 col-sm-3 col-md-3 col-lg-2">
                    <figure class="tutorial-image-wrapper">
                      <img src="~/assets/Tutorial/tutorial-1.svg" class="tutorial-image">
                    </figure>
                  </div>
                  <div class="col-xs-12 first-xs last-sm col-sm-8 col-sm-offset-1 col-md-8 col-lg-6 col-xl-5">
                    <div class="card">
                      <p class="subtitle number colored hidden-xs">02</p>
                      <h3 class="subtitle card-title">Second tutorial slide</h3>
                      <p class="text">First wasn't enough? Well, read this one as well. Huh.</p>
                  </div>
                </div>
              </div>
            </div>
          </slide>
        </carousel>
        <div class="button-container hidden-xs hidden-sm hidden-md">
          <button type="button" class="carousel-button back" @click="slideCarouselBackward"/>
        </div>
        <div class="button-container right hidden-xs hidden-sm hidden-md">
          <button type="button" class="carousel-button" @click="slideCarouselForward"/>    
        </div>
      </div>
    </div>
    <a href="#top" class="button-top hidden-xs hidden-sm hidden-md" />
  </section>
</template>

<script>
export default {
  data () {
    return {
      showCarousel: false
    }
  },
  methods: {
    slideCarouselForward () {
      if (this.showCarousel) this.$refs['tutorial_carousel'].advancePage('forward')
    },

    slideCarouselBackward () {
      if (this.showCarousel) this.$refs['tutorial_carousel'].advancePage('backward')
    }
  },
  mounted () {
    this.showCarousel = true
  }
}
</script>

<style scoped>
.wrapper {
  padding: 3rem 1rem 4rem 1rem;
}

@media screen and (min-width: 36rem) {
  .wrapper {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4rem 0 0 0;
    min-height: 100vh;
  }
}

.tutorial-image-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 2rem;
  height: 20vh;
}

@media screen and (min-width: 36rem) {
  .tutorial-image-wrapper {
    justify-content: flex-end;
    margin-top: 0;
    max-height: 50vh;
    height: auto;
  }
}

@media screen and (min-width: 48rem) {
  .tutorial-image-wrapper {
    max-height: 60vh;
  }
}

@media screen and (min-width: 62rem) {
  .tutorial-image-wrapper {
    max-height: 65vh;
  }
}

.tutorial-image {
  display: block;
  height: 300%;
}

@media screen and (min-width: 36rem) {
  .tutorial-image {
    display: block;
    width: 100%;
    height: auto;
  }
}

.number {
  font-family: "Muli", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  margin-bottom: 1rem;
}

@media screen and (min-width: 48rem) {
  .number {
    margin-bottom: 2rem;
  }
}

.card {
  text-align: left;
}

.title {
  margin-bottom: 0.5rem;
}

.slide {
  margin-top: 2rem;
}

@media screen and (min-width: 48rem) {
  .slide {
    margin-top: 0;
  }
}

.card-title {
  margin-bottom: .5rem;
  color: #B132E4;
  font-size: 24px;
}

@media screen and (min-width: 36rem) {
  .card-title {
    color: black;
  }
}

@media screen and (min-width: 48rem) {
  .card-title {
    margin-bottom: 2rem;
    font-size: 1.75rem;
  }
}

.large-mobile {
  height: 100%;
}

@media screen and (min-width: 36rem) {
  .large-mobile {
    height: auto;
  }
}

.carousel {
  position: relative;
}

.button-container {
  position: absolute;
  top: 42.5%;
  left: 0;
}

.button-container.right {
  right: 0;
  left: auto;
}

.carousel-button {
  padding: 0;
  width: 4rem;
  height: 4rem;
  border: none;
  background-color: #B132E4;
  background-image: url("~/assets/Footer/right-arrow.svg");
  background-position: center;
  background-size: 2rem;
  background-repeat: no-repeat;
  cursor: pointer;
  transition: opacity 0.15s ease-out;
}

.carousel-button.back {
  transform: rotate(180deg);
}

.carousel-button:hover {
  opacity: 0.8;
}

.button-top {
  display: block;
  margin: 0 0 0 auto;
  padding: 0;
  width: 4rem;
  height: 4rem;
  border: none;
  background-color: #F2F2F2;
  background-image: url("~/assets/Footer/right-arrow-purple.svg");
  background-position: center;
  background-size: 2rem;
  background-repeat: no-repeat;
  cursor: pointer;
  transform: rotate(270deg);
}
</style>
