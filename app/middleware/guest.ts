// ~/middleware/guest.ts

// ~/middleware/guest.ts

// ~/middleware/auth.ts

// ~/middleware/auth.ts
export default defineNuxtRouteMiddleware(async to => {
  const authStore = useAuthStore()

  // Verificar autenticación
  const isAuthenticated = await authStore.checkAuth()

  // Si ya está autenticado, redirigir a dashboard
  if (isAuthenticated) {
    return navigateTo('/')
  }
})
