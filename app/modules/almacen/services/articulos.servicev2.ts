import type { ApiResponse } from '../types/articulos/articuloes-response.type'
import type { IArticulo } from '../types/articulos/articulos.types'
import type { ICategoriasConfig } from '../types/articulos/categorias-config.interface'
import type { ICreateArticulo } from '../types/articulos/create-articulo.interface'

export class ArticulosServiceV2 {
  async createArticulo(
    articulo: ICreateArticulo
  ): Promise<ApiResponse<IArticulo>> {
    try {
      const response = await $fetch<{
        success: boolean
        data?: IArticulo
        message: string
        message_code?: string
      }>('/articulo', {
        method: 'POST',
        body: articulo,
        baseURL: useRuntimeConfig().public.apiBase,
        // ← IMPORTANTE: No lanzar errores para 4xx
        ignoreResponseError: true,
      })

      // Si el servidor responde con success: false
      // if (response.status === 409) {
      //   return {
      //     ok: false,
      //     message: response.message,
      //     message_code: response.message_code,
      //   }
      // }

      return {
        ok: true,
        data: response.data!,
        message: response.message,
        message_code: response.message_code,
      }
    } catch (error: any) {
      console.log('🔥 Error inesperado:', error)

      return {
        ok: false,
        status: 500,
        message: 'Error inesperado del servidor',
        message_code: error?.code,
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
