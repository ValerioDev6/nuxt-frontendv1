export interface IComprasResponse {
  idingreso: number
  idproveedor: number
  idusuario: number
  tipo_comprobante: string
  serie_comprobante: string
  num_comprobante: string
  fecha_hora: Date
  estado: string
  impuesto: number
  total: number
  proveedor: Proveedor
  usuario: Usuario
}

export interface Proveedor {
  idpersona: number
  nombre: string
}

export interface Usuario {
  idusuario: number
  nombre: string
}
