<template>
  <div>
    <NuxtLayout>
      <nuxt-page />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/useAuthStore'
const { checkAuth } = useAuthStore()

onMounted(async () => {
  await checkAuth() // Ahora es async
})
</script>
<style scoped></style>
