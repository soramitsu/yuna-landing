<template>
  <header>
    <div class="header">
      <div class="hidden-xs hidden-sm">
        <LanguageSelector class="header-languages" />
      </div>
      <div class="hidden-md hidden-lg hidden-xl">
        <button @click="toggleMenu" :class="isMenuVisible ? 'menu-button menu-button-active' : 'menu-button'" />
      </div>
    </div>
    <div v-show="isMenuVisible" class="hidden-md hidden-lg hidden-xl">
      <div class="header menu-wrapper">
        <Navigation :handleClick="hideMenu" />
        <LanguageSelector class="menu-languages" />
      </div>
    </div>
  </header>
</template>

<script>
import LanguageSelector from '~/components/common/LanguageSelector.vue'
import Navigation from '~/components/common/Navigation.vue'

export default {
  name: 'Header',
  components: {
    LanguageSelector,
    Navigation
  },

  data () {
    return {
      isMenuVisible: false
    }
  },

  methods: {
    toggleMenu () {
      this.isMenuVisible = !this.isMenuVisible
    },
    hideMenu () {
      this.isMenuVisible = false
    }
  }

}
</script>

<style>
.header {
  position: absolute;
  top: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  height: 3rem;
  color: black;
  font-size: 1.25rem;
}

@media screen and (min-width: 62rem) {
  .header {
    padding-right: .5rem;
    padding-left: 1rem;
  }
}

.menu-button {
  display: block;
  width: 3rem;
  height: 3rem;
  outline: none;
  border: none;
  border: none;
  background: none;
  background: url("~/assets/header/bars.svg") no-repeat;
  background-position: center;
  background-size: 1.25rem auto;
  cursor: pointer;
  transition: background-color 0.15s ease-out;
}

.menu-button-active {
  background: url("~/assets/header/cross.svg") no-repeat;
  background-position: center;
  background-size: 1.1rem auto;
}

.menu-button-icon {
  height: 1rem;
}

.header a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

.menu-wrapper {
  top: 3rem;
  flex-direction: column;
  justify-content: center;
  padding: 0 1rem 1.5rem 1rem;
  height: auto;
  background: white;
  box-shadow: 0 4px 4px 0 rgba(177, 50, 228, 0.5);
}

.menu-languages {
  margin-top: .5rem;
  padding-top: .5rem;
  border-top: 1px solid rgba(177, 50, 228, 0.5);
}

.header-languages {
  margin-right: 1rem;
}
</style>