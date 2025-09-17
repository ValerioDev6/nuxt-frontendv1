import type { IVentas } from '../interfaces/ventas.interface'

export const useVentas = () => {
  const { token } = useAuthStore()

  const config = useRuntimeConfig()
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const ventas = ref<IVentas[]>([])

  const getVentas = async () => {
    loading.value = true
    try {
      const response = await $fetch<IVentas[]>('/venta', {
        baseURL: config.public.apiBase,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })
      ventas.value = response
    } catch (err: any) {
      error.value = err.message || 'Error al obtener las ventas'
    } finally {
      loading.value = false
    }
  }
  onMounted(async () => {
    await getVentas()
  })

  const refreshVentas = async () => {
    await getVentas()
  }

  return {
    loading,
    error,
    ventas,

    refreshVentas,
  }
}
