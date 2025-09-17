export interface IRolesResponse {
  success: boolean
  data: IRoles[]
}

export interface IRoles {
  idrol: number
  nombre: string
  descripcion: string
  condicion: boolean
}
