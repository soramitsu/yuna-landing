<template>
  <footer class="footer">
    <div class="container">
      <div class="row middle-lg">
        <div class="col-xs-12 col-md-5 col-lg-4 last-md">
          <div class="contact-container">
            <a class="contact-button">CONTACT</a>
          </div>
        </div>
        <div class="col-xs-12 col-md-7 col-lg-8">
          <a class="logo"><img src="~/assets/Footer/yuna.svg" class="icon" /></a>
          <a class="logo"><img src="~/assets/Footer/soramitsu.svg" class="icon" /></a>
          <a class="logo"><img src="~/assets/Footer/iroha.svg" class="icon" /></a>
        </div>
      </div>
      <div class="bottom">
        <div class="row middle-md">
          <div class="col-xs-12 col-md-7 col-lg-5">
            <div class="links-container">
              <a class="link">YUNA</a>
              <a class="link">Privacy policy</a>
              <a class="link">Soramitsu</a>
            </div>
          </div>
          <div class="col-xs-12 col-md-5 col-lg-4 last-lg">
            <div class="buttons-container">
              <store-buttons />
            </div>
          </div>
          <div class="col-xs-12 col-lg-3 first-lg">
            © 2018 Soramitsu Co., Ltd.
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import StoreButtons from '~/components/common/StoreButtons.vue'

export default {
  components: {
    StoreButtons
  }
}
</script>

<style scoped>
.footer {
  color: white;
  padding: 4rem 1rem 2rem 1rem;
  background: url('~/assets/Footer/background.svg');
  background-size: 100% 100%;
  background-repeat: no-repeat;
}

@media screen and (min-width: 48rem) {
  .footer {
    padding: 4rem 0 2rem 0;
  }
}

@media screen and (min-width: 62rem) {
  .footer {
    padding: 7rem 0 2rem 0;
  }
}

.icon {
  height: 4rem;
}

.logo {
  margin-right: 3rem;
  display: inline-block;
}

@media screen and (min-width: 62rem) {
  .logo {
    margin-bottom: 0;
    margin-right: 4rem;
  }
}

.logo:last-child {
  margin-right: 0;
}

.arrow {
  display: inline-block;
  height: 12px;
}

.contact-button {
  text-align: left;
  display: inline-block;
  letter-spacing: 1px;
  padding: 1rem 2rem;
  min-width: 15rem;
  border: 2px solid white;
  border-radius: 2rem;
  background-color: transparent;
  text-transform: uppercase;
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 3rem;
}

@media screen and (min-width: 48rem) {
  .contact-button {
    margin-bottom: 0;
  }
}

.contact-button:after {
  position: relative;
  float: right;
  top: 2px;
  width: 16px;
  height: 14px;
  content: '';
  background: url('~/assets/Footer/right-arrow.svg');
  background-size: 16px 14px;
}

.bottom {
  margin-top: 0;
}

@media screen and (min-width: 48rem) {
  .bottom {
    margin-top: 1rem;
  }
}

@media screen and (min-width: 62rem) {
  .bottom {
    margin-top: 3rem;
  }
}

@media screen and (min-width: 48rem) {
  .buttons {
    display: block;
    margin-left: auto;
    margin-right: 0;
  }
}

.links-container {
  display: flex;
  flex-direction: column;
}

.link {
  padding: 1rem 0;
  display: inline-block;
}

@media screen and (min-width: 48rem) {
  .link {
    margin-right: 2rem;
  }
}

@media screen and (min-width: 62rem) {
  .link {
    padding: 0;
    margin-bottom: 0;
    margin-right: 4rem;
  }
}

.link:last-child {
  margin-right: 0;
}

.links-container {
  margin-top: 2rem;
  margin-bottom: 1rem;
}

@media screen and (min-width: 48rem) {
  .links-container {
    flex-direction: row;
    align-items: center;
    margin: 0;
  }
}

@media screen and (min-width: 48rem) {
  .contact-container {
    text-align: right;
  }
}

@media screen and (min-width: 48rem) {
  .buttons-container {
    text-align: right;
  }
}
</style>
