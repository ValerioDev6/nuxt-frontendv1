export interface ICategoriesResponse {
  success: boolean
  data: ICategoria[]
  message: string
}

export interface ICategoria {
  idcategoria: number
  nombre: string
  descripcion: string
  condicion: boolean
}
