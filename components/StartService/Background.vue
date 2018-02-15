<template>
  <div class="background-wrapper">
    <div class="yunya" />
    <div class="top" />
    <div class="triangle">
      <div class="container hidden-md hidden-lg hidden-xl">
        <div class="row center-xs">
          <div class="col-xs-12">
            <h2 class="title">YUNA will prove yourself.</h2>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom" />
  </div>
</template>

<style scoped>

.title {
  color: white;
  padding: 0 1rem;
}

.background-wrapper {
  margin-top: -395px;
  pointer-events: none;
}

@media screen and (min-width: 48rem) {
  .background-wrapper {
    position: absolute;
    top: 0;
    right: 0;
    width: 50vw;
    height: 200vh;
    margin: 0;
  }
}

@media screen and (min-width: 62rem) {
  .background-wrapper {
    width: 70vw;
  }
}

.yunya {
  position: relative;
  top: 370px;
  z-index: -1;
  height: 230px;
  background: url("~/assets/StartService/yunya-registration.svg");
  background-size: auto 230px;
  background-repeat: no-repeat;
  background-position: center;
}

@media screen and (min-width: 48rem) {
  .yunya {
    top: 130vh;
    right: 16%;
    height: 320px;
    background-size: auto 320px;
  }
}

@media screen and (min-width: 62rem) {
  .yunya {
    top: 120vh;
    right: 17%;
    height: 420px;
    background-size: auto 420px;
  }
}

@media screen and (min-width: 75rem) {
  .yunya {
    top: 120vh;
    right: 17%;
    height: 480px;
    background-size: auto 480px;
  }
}

.triangle {
  display: flex;
  align-items: flex-end;
  position: relative;
  z-index: -4;
  width: 100%;
  height: 360px;
  background-image: url("~/assets/StartService/polkadots.svg"),
    linear-gradient(-180deg, #ad23e2 0%, #db22e2 100%);
  background-attachment: fixed;
  padding-bottom: 3rem;
}

@media screen and (min-width: 48rem) {
  .triangle {
    height: 100%;
    position: absolute;
    top: 0;
    background-image: url("~/assets/StartService/polkadots.svg"),
      linear-gradient(-180deg, #ad23e2 0%, #db22e2 100%);
    background-attachment: fixed;
  }
}

.top {
  position: relative;
  z-index: -3;
  top: 165px;
  width: 100%;
  height: 165px;
  background: url("~/assets/StartService/triangle-mask-top.svg");
  background-size: 100% 165px;
  background-repeat: no-repeat;
}

@media screen and (min-width: 48rem) {
  .top {
    position: absolute;
    height: 100%;
    width: 60%;
    top: 0;
    background-size: 100% 100%;
  }
}

@media screen and (min-width: 62rem) {
  .top {
    width: 80%;
  }
}

@media screen and (min-width: 48rem) {
  .bottom {
    position: absolute;
    z-index: -3;
    height: 50%;
    width: 30%;
    top: 50%;
    right: 0;
    background: url("~/assets/StartService/triangle-mask-bottom.svg");
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
}

@media screen and (min-width: 62rem) {
  .bottom {
    height: 60%;
    width: 48%;
    top: 40.1%;
  }
}
</style>
