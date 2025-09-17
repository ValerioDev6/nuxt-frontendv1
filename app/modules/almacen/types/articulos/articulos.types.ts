export interface IArticulosResponse {
  success: boolean
  data: IArticulo[]
  message: string
}

export interface IArticulo {
  idarticulo: number
  codigo: string
  nombre: string
  precio_venta: number
  stock: number
  descripcion: string
  condicion: boolean
  idcategoria: number
  categoria_nombre: string
}
