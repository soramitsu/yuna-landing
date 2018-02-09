<template>
  <section class="wrapper">
    <div class="container">
      <div class="row center-xs">
        <div class="col-xs-12">
          <img src="~/assets/yuna-logo.svg" class="logo" />
        </div>
      </div>
      <div class="row">
        <div class="col-xs-12">
          <h2 class="title">CONNECTING+<br/>IDENTITY</h2>
          <div class="info">
            <p>YUNA will prove you are yourself.</p>
            <p>It can help startdash when you want to use a service</p>
          </div>
          <div class="buttons-wrapper">
            <a class="button"><img src="~/assets/BadgeAppstore.svg" /></a>
            <a class="button"><img src="~/assets/BadgeGoogleplay.svg" /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wrapper {
  margin: 4rem 1rem;
}

.logo {
  width: 6rem;
  margin-bottom: 4rem;
}

.info {
  margin-top: 1rem;
  margin-bottom: 4rem;
  line-height: 1.5rem;
}

.title {
  color: #B132E4;
  line-height: 1;
}

.button {
  display: inline-block;
  margin-bottom: 1rem;
  margin-right: 1rem;
}

.button+.button {
  margin-right: 0;
}
</style>
