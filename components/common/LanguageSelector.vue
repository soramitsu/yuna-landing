<template>
  <div>
    <nuxt-link to="/en" :class="locale === 'en' ? 'link link-active' : 'link'">en</nuxt-link>
    <nuxt-link to="/" :class="locale === 'ja' ? 'link link-active' : 'link'">ja</nuxt-link>
    <nuxt-link to="/ru" :class="locale === 'ru' ? 'link link-active' : 'link'">ru</nuxt-link>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'LanguageSelector',
  computed: mapState([
    'locale'
  ])
}
</script>

<style scoped>
.link {
  color: black;
  padding: .5rem .75rem;
  text-decoration: none;
  font-family: "Muli", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-weight: 800;
}

@media screen and (min-width: 48rem) {
  .link {
    color: white;
  }
}

@media screen and (min-width: 62rem) {
  .link {
    padding: .5rem;
  }
}

.link-active {
  color: #B132E4 !important;
}

@media screen and (min-width: 48rem) {
  .link-active {
    color: #FFE17F !important;
  }
}
</style>