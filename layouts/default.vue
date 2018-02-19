<template>
  <div>
    <nuxt/>
  </div>
</template>

<style>
html {
  font-family: "Lato", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  word-spacing: 1px;
  -ms-text-size-adjust: 100%;
  -webkit-text-size-adjust: 100%;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  box-sizing: border-box;
  line-height: 1.5;
}

*, *:before, *:after {
  box-sizing: border-box;
  margin: 0;
}

p+p {
  margin-top: .5rem;
}

body {
  overflow-x: hidden;
  font-size: 16px;
}

@media screen and (min-width: 48rem) {
  body {
    font-size: 18px;
  }
}

h1, h2, h3, h4, h5, h6 {
  font-family: "Muli", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

a {
  cursor: pointer;
  transition: opacity 0.15s ease-out;
}

a:hover {
  opacity: 0.7;
}
</style>
