<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtWelcome />
  </div>

  <button class="btn primary" @click="save" :disabled="loadingData">
    Test
  </button>

</template>

<script setup lang="ts">

  import type { IProduct } from "~/types/products";
  import { useProduct } from "#imports";

  const {
    getProduct,
    products
  } = useProduct();

  const loadingData = ref(false);

  const clearError = () => {

    error.value = false;
    errorMessage.value = "";

  }

  const save = async () => {

    try {
      const product = getProductById("cmqkyml7c0001m3bo4ov40w8a");

      console.log("product: ", product)

      clearError();

    } catch {

      error.value = true
      errorMessage.value = "Error saving product"

    } 
  }

</script>