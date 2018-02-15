<template>
  <section class="wrapper">
    <div class="container">
      <div class="row center-sm">
        <div class="col-xs-12">
          <div class="heading-wrapper">
            <h2 class="title gradient-reverse">YUNA will prove yourself.</h2>
          </div>
        </div>
      </div>
    </div>

    <article class="card-wrapper">
      <div class="container">
        <div class="row middle-xs">
          <div class="col-xs-12 col-sm-10 col-md-7 col-lg-6">
            <div class="card">
              <span class="title number">01</span>
              <h3 class="subtitle card-title">You enter information only once</h3>
              <p class="text">Let's register your information with YUNA. Information is stored only on your terminal. It will not be transmitted outside without your permission</p>
            </div>
          </div>
          <div class="col-xs-12 col-md-5 col-lg-6 yunya-wrapper">
            <figure class="yunya-container">
              <img src="~/assets/Features/yunya-01.svg" class="yunya" />
            </figure>
          </div>
        </div>
      </div>
    </article>

    <article class="card-wrapper green left">
      <div class="container">
        <div class="row middle-xs">
          <div class="col-xs-12 col-sm-offset-2 col-sm-10 col-md-offset-0 col-md-7 col-lg-6">
            <div class="card">
              <span class="title number">02</span>
              <h3 class="subtitle card-title">Smooth app integration</h3>
              <p class="text">You can complete registration of allied apps smoothly</p>
            </div>
          </div>
          <div class="col-xs-12 col-md-5 col-lg-6 first-md yunya-wrapper-green">
            <figure class="yunya-container left">
              <img src="~/assets/Features/yunya-02.svg" class="yunya left" />
            </figure>
          </div>
        </div>
      </div>
    </article>

    <article class="card-wrapper orange">
      <div class="container">
        <div class="row middle-xs">
          <div class="col-xs-12 col-sm-10 col-md-7 col-lg-6">
            <div class="card">
              <span class="title number">03</span>
              <h3 class="subtitle card-title">Get and use YUNA point</h3>
              <p class="text">You can get points by using YUNA. You can earn points by activating, such as registering and enjoing YUNA cooperation games.</p>
            </div>
          </div>
          <div class="col-xs-12 col-md-5 col-lg-6 yunya-wrapper-orange">
            <figure class="yunya-container">
              <img src="~/assets/Features/yunya-03.svg" class="yunya" />
            </figure>
          </div>
        </div>
      </div>
    </article>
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
  padding: 3rem 0 0 0;
}

@media screen and (min-width: 48rem) {
  .wrapper {
    padding-top: 7rem;
  }
}

.heading-wrapper {
  padding: 0 1rem;
}

@media screen and (min-width: 48rem) {
  .heading-wrapper {
    margin-bottom: 2rem;
  }
}

.card {
  position: relative;
  padding: 0 2rem 4rem 2rem;
  background-color: white;
}

@media screen and (min-width: 36rem) {
  .card {
    padding-top: 3rem;
    box-shadow: 8px 8px 0 0 rgba(177,50,228,0.25);
  }
}

@media screen and (min-width: 48rem) {
  .card {
    padding: 3rem 2rem;
  }
}


@media screen and (min-width: 62rem) {
  .card {
    padding: 4rem;
  }
}

@media screen and (min-width: 75rem) {
  .card {
    padding: 6rem;
  }
}

.number {
  display: block;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 800;
  font-family: "Muli", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

@media screen and (min-width: 36rem) {
  .number {
    position: absolute;
    top: -1.4rem;
    margin-bottom: 0;
    text-align: left;
  }
}

.card-title {
  margin-bottom: 1.5rem;
}

@media screen and (min-width: 62rem) {
  .card-title {
    margin-bottom: 2rem;
  }
}

.yunya-wrapper {
  background: linear-gradient(-180deg, #88DDE1 0%, #68CBEC 100%) no-repeat;
}

.yunya-wrapper-green {
  background: linear-gradient(-180deg, #A5E999 0%, #6ADE9C 100%) no-repeat;
}

.yunya-wrapper-orange {
  background: linear-gradient(-180deg, #FFBD7D 0%, #FF9A84 100%) no-repeat;
}

@media screen and (min-width: 36rem) {
  .yunya-wrapper, .yunya-wrapper-green, .yunya-wrapper-orange {
    background: none;
  }
}

.card-wrapper {
  margin-top: 4rem;
  margin-bottom: 4rem;
}

.card-wrapper:last-child {
  margin-bottom: 0;
}

@media screen and (min-width: 36rem) {
  .card-wrapper {
    background: linear-gradient(-180deg, #88DDE1 0%, #68CBEC 100%) no-repeat;
    background-position-y: bottom;
    background-size: 100% 75%;
  }

  .card-wrapper.green {
    background: linear-gradient(-180deg, #A5E999 0%, #6ADE9C 100%) no-repeat;
    background-position-y: bottom;
    background-size: 100% 75%;
  }

  .card-wrapper.orange {
    background: linear-gradient(-180deg, #FFBD7D 0%, #FF9A84 100%) no-repeat;
    background-position-y: bottom;
    background-size: 100% 75%;
  }
}

@media screen and (min-width: 48rem) {
  .card-wrapper {
    background: linear-gradient(-180deg, #88DDE1 0%, #68CBEC 100%) no-repeat;
    background-position-x: right;
    background-size: 75% 100%;
  }

  .card-wrapper.green {
    background: linear-gradient(-180deg, #A5E999 0%, #6ADE9C 100%) no-repeat;
    background-position-x: right;
    background-size: 75% 100%;
  }

  .card-wrapper.orange {
    background: linear-gradient(-180deg, #FFBD7D 0%, #FF9A84 100%) no-repeat;
    background-position-x: right;
    background-size: 75% 100%;
  }

  .card-wrapper.left {
    background-position-x: left;
  }
}

@media screen and (min-width: 62rem) {
  .card-wrapper {
    padding-top: 0;
  }
}

.yunya-container {
  position: relative;
  top: -3rem;
  display: flex;
  overflow: hidden;
  margin-bottom: -3rem;
  justify-content: center;
  padding-left: 2rem;
  height: 16rem;
}

@media screen and (min-width: 36rem) {
  .yunya-container {
    top: -3.5rem;
    margin-bottom: -3.5rem;
    justify-content: flex-end;
    padding-left: 0;
  }

  .yunya-container.left {
    justify-content: flex-start;
  }
}

@media screen and (min-width: 48rem) {
  .yunya-container  {
    position: initial;
    overflow: initial;
    margin: 0;
    height: initial;
  }
}

.yunya {
  display: block;
  height: 18rem;
  pointer-events: none;
}

@media screen and (min-width: 48rem) {
  .yunya {
    position: relative;
    top: -2rem;
    margin-bottom: -2rem;
    height: 24.5rem;
  }
}

@media screen and (min-width: 62rem) {
  .yunya {
    height: 34rem;
  }
}
</style>
