<template>
  <section class="wrapper">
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
      :paginationActiveColor="'#B132E4'">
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
                    <p class="subtitle number colored hidden-xs">01.</p>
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
                    <p class="subtitle number colored hidden-xs">02.</p>
                    <h3 class="subtitle card-title">Second tutorial slide</h3>
                    <p class="text">First wasn't enough? Well, read this one as well. Huh.</p>
                </div>
              </div>
            </div>
          </div>
        </slide>
      </carousel>
    </div>
  </section>
</template>

<script>
export default {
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
  padding: 3rem 1rem 4rem 1rem;
  min-height: 100vh;
}

@media screen and (min-width: 36rem) {
  .wrapper {
    padding: 4rem 0 4rem 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}

.tutorial-image-wrapper {
  margin-top: 2rem;
  height: 20vh;
  display: flex;
  justify-content: center;
}

@media screen and (min-width: 36rem) {
  .tutorial-image-wrapper {
    margin-top: 0;
    height: auto;
    max-height: 50vh;
    justify-content: flex-end;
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
  height: 300%;
  display: block;
}

@media screen and (min-width: 36rem) {
  .tutorial-image {
    width: 100%;
    height: auto;
    display: block;
  }
}


.number {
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
  font-size: 24px;
  color: #B132E4;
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

</style>
