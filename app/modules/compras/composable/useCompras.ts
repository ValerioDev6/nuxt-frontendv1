import type { IComprasResponse } from '../interfaces/compras.interface'

export const useCompras = () => {
  const config = useRuntimeConfig()
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const compras = ref<IComprasResponse[]>([])

  const getCompras = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await $fetch<IComprasResponse[]>('/compra', {
        baseURL: config.public.apiBase,
        method: 'GET',
      })
      compras.value = response
    } catch (err: any) {
      error.value = err.message || 'Error al obtener las compras'
    } finally {
      loading.value = false
    }
  }
  onMounted(async () => {
    getCompras()
  })

  const refreshCompras = async () => {
    getCompras()
  }

  return {
    compras,
    loading,
    error,

    refreshCompras,
  }
}
