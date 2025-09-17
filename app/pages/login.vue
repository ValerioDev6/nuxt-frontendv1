<!-- ~/pages/login.vue -->
<template>
  <v-card class="pa-6" elevation="10">
    <v-card-title class="text-center mb-6">
      <h2 class="text-h5 font-weight-bold">Iniciar Sesión</h2>
    </v-card-title>

    <v-form @submit.prevent="handleLogin">
      <v-text-field
        v-model="email"
        label="Email"
        type="email"
        prepend-inner-icon="mdi-email"
        variant="outlined"
        class="mb-4"
        :rules="[rules.required, rules.email]"
      />

      <v-text-field
        v-model="password"
        label="Contraseña"
        type="password"
        prepend-inner-icon="mdi-lock"
        variant="outlined"
        class="mb-4"
        :rules="[rules.required]"
      />

      <v-btn
        type="submit"
        color="primary"
        size="large"
        block
        :loading="loading"
      >
        Ingresar
      </v-btn>
    </v-form>

    <!-- Snackbar para errores -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="3000"
      location="bottom right"
    >
      {{ snackbar.text }}
      <template v-slot:actions>
        <v-btn color="white" variant="text" @click="snackbar.show = false">
          Cerrar
        </v-btn>
      </template>
    </v-snackbar>
  </v-card>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/useAuthStore'
definePageMeta({
  middleware: 'guest', // Esto evitará que usuarios autenticados vean el login
  layout: 'auth', // Si tienes un layout específico para auth
})
const authStore = useAuthStore()
const email = ref('')
const password = ref('')
const loading = ref(false)

const snackbar = ref({
  show: false,
  text: '',
  color: 'error' as 'error' | 'success' | 'warning' | 'info',
})

const rules = {
  required: (v: string) => !!v || 'Campo requerido',
  email: (v: string) => /.+@.+\..+/.test(v) || 'Email no válido',
}

const handleLogin = async () => {
  loading.value = true
  const success = await authStore.login(email.value, password.value)
  loading.value = false

  if (success) {
    navigateTo('/') // Redirige a la raíz después del login
  } else {
    // Mostrar error (opcional: usar snackbar)
    snackbar.value = {
      show: true,
      text: 'Credenciales incorrectas. Verifica tu email y contraseña.',
      color: 'error',
    }
  }
}
</script>
