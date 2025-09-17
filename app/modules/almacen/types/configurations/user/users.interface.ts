export interface IUserResponse {
  success: boolean
  data: IUser[]
  message: string
}

export interface IUser {
  idusuario: number
  idrol: number
  nombre: string
  tipo_documento: string
  num_documento: string
  direccion: string
  telefono: string
  email: string
  condicion: boolean
  rolNombre: string
}
