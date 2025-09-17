<template>
  <v-container iner fluid>
    <h2>Nueva COmpra</h2>
  </v-container>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth', // Usa el middleware de autenticación
})
</script>
