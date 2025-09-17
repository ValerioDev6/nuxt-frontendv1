export default defineNuxtRouteMiddleware(async to => {
  const authStore = useAuthStore()

  // Verificar autenticación
  const isAuthenticated = await authStore.checkAuth()

  if (!isAuthenticated) {
    return navigateTo('/login')
  }
})
