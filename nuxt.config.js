module.exports = {
  /*
  ** Headers of the page
  */
  head: {
    title: 'YUNA::landing',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'A landing for YUNA project' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Lato' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Muli:700,800' }
    ]
  },
  css: [
    { src: 'flexboxgrid2/flexboxgrid2.css', lang: 'css' }
  ],
  /*
  ** Customize the progress bar color
  */
  loading: { color: '#B132E4' },
  /*
  ** Build configuration
  */
  build: {
    /*
    ** Run ESLint on save
    */
    extend (config, { isDev, isClient }) {
      if (isDev && isClient) {
        config.module.rules.push({
          enforce: 'pre',
          test: /\.(js|vue)$/,
          loader: 'eslint-loader',
          exclude: /(node_modules)/
        })
      }
    }
  },
  plugins: ['~/plugins/i18n.js', { src: '~/plugins/vue-carousel', ssr: false }],
  router: {
    middleware: 'i18n'
  },
  generate: {
    routes: ['/', '/en', '/ru']
  }
}
