import type { ApiResponse } from '../types/articulos/articuloes-response.type'
import type { IArticulo } from '../types/articulos/articulos.types'
import type { ICategoriasConfig } from '../types/articulos/categorias-config.interface'
import type { ICreateArticulo } from '../types/articulos/create-articulo.interface'

export class ArticulosService {
  async createArticulo(
    articulo: ICreateArticulo
  ): Promise<ApiResponse<IArticulo>> {
    try {
      const { $CSHARP_API } = useNuxtApp()

      const response = await $CSHARP_API.post('/articulos', articulo)
      const { message, message_code } = response.data
      if (!response.data.ok || response.data.status === 409) {
        return {
          ok: false,
          status: response.data.status || 409,
          message: message.toString(),
          message_code,
        }
      }

      return {
        ok: true,
        data: response.data,
        message: message.toString(),
        message_code,
      }
    } catch (error: any) {
      return {
        ok: false,
        status: 400,
        message: 'Error de envio de datos',
        message_code: error.code,
      }
    }
  }

  async getCategorias(): Promise<ICategoriasConfig[]> {
    const data = await $fetch<ICategoriasConfig[]>('/articulo/config', {
      baseURL: useRuntimeConfig().public.apiBase,
    })
    return data
  }
}
