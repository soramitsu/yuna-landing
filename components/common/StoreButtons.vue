<template>
  <div class="buttons-wrapper">
    <a class="button"><img src="~/assets/MarketButtons/BadgeAppstore.svg" class="button-image"/></a>
    <a class="button"><img src="~/assets/MarketButtons/BadgeGoogleplay.svg" class="button-image"/></a>
  </div>
</template>

<style scoped>
.buttons-wrapper{
  margin-top: 1rem;
}

.button {
  display: inline-block;
  margin-bottom: 1rem;
  margin-right: 1rem;
}

.button-image {
   height: 40px;
}

@media screen and (min-width: 36rem) {
  .button {
    margin-right: 2rem;
  }
}

.button+.button {
  margin-right: 0;
}
</style>