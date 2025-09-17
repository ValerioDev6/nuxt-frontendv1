import type {
  IArticulo,
  IArticulosResponse,
} from '~/modules/almacen/types/articulos/articulos.types'

export const useArticulos = () => {
  const config = useRuntimeConfig()

  const articulos = ref<IArticulo[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const getArticulos = async () => {
    try {
      loading.value = true
      error.value = null

      const response = await $fetch<IArticulosResponse>('/articulo', {
        baseURL: config.public.apiBase,
        method: 'GET',
      })

      if (response.success) {
        articulos.value = response.data
      } else {
        error.value = response.message
      }
      return response
    } catch (err: any) {
      error.value = err.message || 'Error al obtener articulos'
      throw err
    } finally {
      loading.value = true
    }
  }

  onMounted(async () => {
    await getArticulos()
  })

  const refreshArticulos = async () => {
    await getArticulos()
  }

  return {
    //estados
    articulos,
    loading,
    error,

    // metodos
    refreshArticulos,
  }
}
