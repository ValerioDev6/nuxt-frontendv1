import type {
  ICategoria,
  ICategoriesResponse,
} from '~/modules/almacen/types/categorias/categorias.types'

export const useCategorias = () => {
  const config = useRuntimeConfig()

  // Estado reactivo
  const categorias = ref<ICategoria[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Obtener todas las categorías
  const getCategorias = async () => {
    try {
      loading.value = true
      error.value = null

      const response = await $fetch<ICategoriesResponse>('/Categorias', {
        baseURL: config.public.apiBase,
        method: 'GET',
      })

      if (response.success) {
        categorias.value = response.data
      } else {
        error.value = response.message
      }

      return response
    } catch (err: any) {
      error.value = err.message || 'Error al obtener categorías'
      throw err
    } finally {
      loading.value = false
    }
  }
  onMounted(async () => {
    await getCategorias()
  })

  const refreshCategories = async () => {
    await getCategorias()
  }

  return {
    // Estado
    categorias: readonly(categorias),
    loading: readonly(loading),
    error: readonly(error),

    // Métodos
    getCategorias,
    refreshCategories,
    // updateCategoria,
    // deleteCategoria,
  }
}
