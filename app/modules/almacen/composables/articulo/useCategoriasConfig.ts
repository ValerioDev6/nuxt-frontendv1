import { ArticulosService } from '../../services/articulos.service'
import type { ICategoriasConfig } from '../../types/articulos/categorias-config.interface'

const categorias = ref<ICategoriasConfig[]>([])

export const useCategoriasConfig = () => {
  const service = new ArticulosService()

  const fetchCategorias = async () => {
    categorias.value = await service.getCategorias()
  }

  onMounted(async () => {
    await fetchCategorias()
  })
  return {
    categorias,
    fetchCategorias,
  }
}
