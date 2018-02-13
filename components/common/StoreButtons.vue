<template>
  <div class="buttons-wrapper">
    <a class="button"><img :src="badgeGooglePlay" class="button-image"/></a>
    <a class="button"><img :src="badgeAppStore" class="button-image"/></a>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'LanguageSelector',
  computed: {
    badgeAppStore: function () { return '/images/MarketButtons/AppStore/Download_on_the_App_Store_Badge_' + this.locale + '.svg' },
    badgeGooglePlay: function () { return '/images/MarketButtons/GooglePlay/' + this.locale + '_get.svg' },
    ...mapState([
      'locale'
    ])
  }
}
</script>

<style scoped>
.buttons-wrapper{
  margin-top: 1rem;
  font-size: 0;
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