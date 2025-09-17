export interface IVentas {
  idventa: number
  idcliente: number
  idusuario: number
  tipo_comprobante: string
  serie_comprobante: string
  num_comprobante: string
  fecha_hora: Date
  impuesto: number
  total: number
  estado: string
  cliente: Cliente
  usuario: Usuario
}

export interface Cliente {
  idpersona: number
  nombre: string
}

export interface Usuario {
  idusuario: number
  nombre: string
}
