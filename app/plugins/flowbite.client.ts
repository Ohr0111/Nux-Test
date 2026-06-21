import { defineNuxtPlugin } from '#app'
import { initFlowbite } from 'flowbite'
import { nextTick } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  const init = () => {
    nextTick(() => {
      initFlowbite()
    })
  }

  init()

  const router = nuxtApp.$router
  if (router) {
    router.afterEach(() => {
      init()
    })
  }

  return {
    provide: {
      initFlowbite,
      reinitFlowbite: init,
    },
  }
})