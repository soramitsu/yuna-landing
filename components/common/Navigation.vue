<template>
  <nav class="links-container">
    <a class="link" @click="handleClick">YUNA</a>
    <a class="link" @click="handleClick">Privacy policy</a>
    <a class="link" @click="handleClick">Soramitsu</a>
  </nav>
</template>

<script>
export default {
  name: 'Navigation',
  props: {
    handleClick: {
      type: Function,
      default: () => {}
    }
  }
}
</script>

<style scoped>
.link {
  padding: .5rem .45rem;
  margin: 0 .5rem;
  display: block;
  color: black;
}

@media screen and (min-width: 48rem) {
  .link {
    margin: 0;
    margin-right: 2rem;
    color: white;
  }
}

@media screen and (min-width: 62rem) {
  .link {
    padding: 0;
    margin-bottom: 0;
    margin-right: 4rem;
  }
}

@media screen and (min-width: 62rem) {
  .link:last-child {
    margin-right: 0;
  }
}

.links-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
}

@media screen and (min-width: 48rem) {
  .links-container {
    justify-content: flex-start;
    flex-direction: center;
    align-items: center;
    justify-content: center;
  }
}
</style>