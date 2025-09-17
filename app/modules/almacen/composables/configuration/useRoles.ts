import type {
  IRoles,
  IRolesResponse,
} from '../../types/configurations/roles/roles.interface'

export const useRoles = () => {
  const config = useRuntimeConfig()
  const roles = ref<IRoles[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  async function GetRoles() {
    loading.value = true
    error.value = null

    try {
      const response = $fetch<IRolesResponse>('/rol', {
        baseURL: config.public.apiBase,
        method: 'GET',
      })

      if ((await response).success) {
        roles.value = (await response).data
      }
    } catch (err: any) {
      error.value = err.message || 'Error al obtener roles'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function RefreshRoles() {
    await GetRoles()
  }

  onMounted(async () => {
    await GetRoles()
  })

  return {
    roles,
    loading,
    error,

    RefreshRoles,
  }
}
