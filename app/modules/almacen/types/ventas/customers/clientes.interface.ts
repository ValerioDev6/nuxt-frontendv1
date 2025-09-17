export interface ICustomersResponse {
  success: boolean
  data: ICustomer[]
  message: string
}

export interface ICustomer {
  idpersona: number
  tipo_persona: string
  nombre: string
  tipo_documento: string
  num_documento: string
  direccion: string
  telefono: string
  email: string
}
