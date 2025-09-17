import type {
  IUser,
  IUserResponse,
} from '../../types/configurations/user/users.interface'

export const useUsuario = () => {
  const config = useRuntimeConfig()
  const users = ref<IUser[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const getUsers = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await $fetch<IUserResponse>('/usuario', {
        baseURL: config.public.apiBase,
        method: 'GET',
      })

      if (response.success) {
        users.value = response.data
      } else {
        error.value = response.message
      }
      return response
    } catch (err: any) {
      error.value = err.message || 'Error al obtener usuarios'
      throw err
    } finally {
      loading.value = false
    }
  }
  async function refreshUsuarios() {
    await getUsers()
  }

  onMounted(async () => {
    await getUsers()
  })
  return {
    users,
    loading,
    error,
    refreshUsuarios,
  }
}
