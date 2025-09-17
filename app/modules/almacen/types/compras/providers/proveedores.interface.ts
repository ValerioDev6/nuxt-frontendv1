export interface IProveedoresResponse {
  success: boolean
  data: IProvider[]
  message: string
}

export interface IProvider {
  idpersona: number
  tipo_persona: string
  nombre: string
  tipo_documento: string
  num_documento: string
  direccion: string
  telefono: string
  email: string
}
