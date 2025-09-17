// ~/stores/useAuthStore.ts
import { useLocalStorage } from '@vueuse/core'
import { defineStore } from 'pinia'

export enum AuthStatus {
  Authenticated = 'Authenticated',
  UnAuthenticated = 'UnAuthenticated',
  Checking = 'Checking',
}

interface Usuario {
  idusuario: number
  nombre: string
  email: string
  rol: Rol
}

interface Rol {
  idrol: number
  nombre: string
}

interface IAuthResponse {
  token: string
  usuario: Usuario
}

export const useAuthStore = defineStore('authStore', () => {
  const config = useRuntimeConfig()
  const token = useLocalStorage('token', '')
  const role = useLocalStorage('role', '')
  const user = ref<Usuario | null>(null)
  const authStatus = ref<AuthStatus>(AuthStatus.Checking)

  // Computed para verificar si está autenticado
  const isAuthenticated = computed(() => {
    return authStatus.value === AuthStatus.Authenticated && !!token.value
  })

  // Login
  // Login CORREGIDO
  const login = async (email: string, password: string) => {
    authStatus.value = AuthStatus.Checking
    try {
      // $fetch devuelve directamente los datos, no un objeto con data/error
      const response = await $fetch<IAuthResponse>(
        `${config.public.apiBase}/auth/login`,
        {
          method: 'POST',
          body: { email, password },
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )

      // Si llegamos aquí, la respuesta fue exitosa
      if (!response || !response.token || !response.usuario) {
        await logout()
        return false
      }

      // Guardar datos
      user.value = response.usuario
      token.value = response.token
      role.value = response.usuario.rol.nombre
      authStatus.value = AuthStatus.Authenticated

      console.log('Login exitoso, redirigiendo...')
      return true
    } catch (err) {
      console.error('Error en login:', err)
      await logout()
      throw new Error('Credenciales incorrectas')
    }
  }

  // Logout
  const logout = () => {
    user.value = null
    token.value = ''
    role.value = ''
    authStatus.value = AuthStatus.UnAuthenticated
    console.log('Logout completado')
  }

  // Verificar autenticación - MEJORADO
  // checkAuth CORREGIDO
  const checkAuth = async (): Promise<boolean> => {
    if (!token.value) {
      authStatus.value = AuthStatus.UnAuthenticated
      return false
    }

    try {
      authStatus.value = AuthStatus.Checking

      // $fetch devuelve directamente los datos o lanza excepción
      const userData = await $fetch(`${config.public.apiBase}/auth/me`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      })

      // Si llegamos aquí, el token es válido
      if (!userData) {
        await logout()
        return false
      }

      // Actualizar datos del usuario
      user.value = userData as Usuario
      authStatus.value = AuthStatus.Authenticated
      console.log('Usuario autenticado:', userData)
      return true
    } catch (err) {
      console.error('Token inválido:', err)
      await logout()
      return false
    }
  }

  // Método para verificar estado actual sin llamar al backend
  const getAuthStatus = () => {
    return {
      status: authStatus.value,
      isAuthenticated: isAuthenticated.value,
      user: user.value,
      token: token.value,
    }
  }

  return {
    user: readonly(user),
    token: readonly(token),
    role: readonly(role),
    authStatus: readonly(authStatus),
    isAuthenticated,
    login,
    logout,
    checkAuth,
    getAuthStatus,
  }
})
