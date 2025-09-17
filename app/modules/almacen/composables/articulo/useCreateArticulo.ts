import { useForm } from 'vee-validate'
import { ref } from 'vue' // ← FALTABA ESTO
import * as yup from 'yup'
import { ArticulosService } from '../../services/articulos.service'

export const useCreateArticulo = () => {
  const articuloService = new ArticulosService()

  const loading = ref<boolean>(false)
  const toast = useToast()

  const validateSchema = yup.object({
    codigo: yup.string().required(),
    nombre: yup
      .string()
      .required()
      .min(6, 'El nombre debe tener al menos 6 caracteres'),
    precio_venta: yup.number().required(), // ← CORREGIDO: era string, ahora number
    stock: yup.number().required(), // ← CORREGIDO: era string, ahora number
    descripcion: yup.string().optional(),
    condicion: yup.bool().optional(),
    idcategoria: yup.number().required(),
  })

  const { defineField, errors, handleSubmit, resetForm } = useForm({
    validationSchema: validateSchema,
  })

  const [codigo, codigoAttr] = defineField('codigo')
  const [nombre, nombreAttr] = defineField('nombre')
  const [precio_venta, precio_ventaAttr] = defineField('precio_venta')
  const [stock, stockAttr] = defineField('stock')
  const [descripcion, descripcionAttr] = defineField('descripcion')
  const [condicion, condicionAttr] = defineField('condicion')
  const [idcategoria, idcategoriaAttr] = defineField('idcategoria')

  const onSubmit = handleSubmit(async values => {
    loading.value = true
    try {
      const result = await articuloService.createArticulo({
        codigo: values.codigo,
        nombre: values.nombre,
        precio_venta: values.precio_venta,
        stock: values.stock,
        descripcion: values.descripcion,
        condicion: values.condicion,
        idcategoria: values.idcategoria,
      })

      if (result.ok === false) {
        toast.error({
          title: 'Error',
          message: result.message,

          position: 'topRight',
        })
        return
      }
      toast.success({
        title: 'Éxito',
        message: result.message,
        position: 'topRight',
      })

    
    } catch (error) {
      toast.error({
        title: 'Error!',
        message: `Error al crear el artículo: ${error}`,
        position: 'topRight',
      })
    } finally {
      loading.value = false
    }
  })

  return {
    codigo,
    codigoAttr,
    nombre,
    nombreAttr,
    precio_venta,
    precio_ventaAttr,
    stock,
    stockAttr,
    descripcion,
    descripcionAttr,
    condicion,
    condicionAttr,
    idcategoria,
    idcategoriaAttr,
    errors,
    onSubmit,
    resetForm,
    loading,
  }
}
