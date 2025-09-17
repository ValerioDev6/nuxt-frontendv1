import type {
  IProveedoresResponse,
  IProvider,
} from '../../types/compras/providers/proveedores.interface'

export const useProveedores = () => {
  const config = useRuntimeConfig()
  const proveedores = ref<IProvider[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  const getProveedores = async () => {
    try {
      loading.value = true
      error.value = null

      const response = await $fetch<IProveedoresResponse>(
        '/persona/listar-proveedores',
        {
          baseURL: config.public.apiBase,
          method: 'GET',
        }
      )
      if (response.success) {
        proveedores.value = response.data
      } else {
        error.value = response.message
      }

      return response
    } catch (err: any) {
      error.value = err.message || 'Error al obtener proveedores'
      throw err
    } finally {
      loading.value = false
    }
  }

  onMounted(async () => {
    await getProveedores()
  })

  const refreshProveedores = async () => {
    await getProveedores()
  }

  return {
    proveedores,
    loading,
    error,

    refreshProveedores,
  }
}
