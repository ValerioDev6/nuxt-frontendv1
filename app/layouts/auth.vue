<template>
  <v-app>
    <v-main>
      <v-container fluid class="fill-height">
        <v-row justify="center" align="center">
          <v-col cols="12" sm="8" md="4">
            <!-- Slot para el formulario de login -->
            <slot />
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
// Verificar si ya está autenticado y redirigir a "/"
// const { authStatus } = useAuthStore()

// onMounted(() => {
//   if (authStatus.value === AuthStatus.Authenticated) {
//     navigateTo('/')
//   }
// })
</script>
