<template>
  <div class="background-wrapper">
    <div class="yunya" />
    <div class="top" />
    <div class="triangle" />
  </div>
</template>

<style scoped>
.background-wrapper {
  margin-top: -395px;
}

.yunya {
  position: relative;
  top: 370px;
  z-index: 1;
  height: 230px;
  background: url('~/assets/StartService/yunya-registration.svg');
  background-size: auto 230px;
  background-repeat: no-repeat;
  background-position: center;
}

.triangle {
  width: 100%;
  height: 240px;
  background-image: linear-gradient(-180deg, #AD23E2 0%, #DB22E2 100%);
}

.top {
  position: relative;
  top: 165px;
  width: 100%;
  height: 165px;
  background: url('~/assets/StartService/registration-xs-mask.svg');
  background-size: 100% 165px;
  background-repeat: no-repeat;
}
</style>
