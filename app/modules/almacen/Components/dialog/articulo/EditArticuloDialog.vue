<template>
  <v-dialog v-model="internalDialog" max-width="700px">
    <v-card class="rounded-xl">
      <v-card-title class="text-h6 font-weight-bold pb-0">
        Actualizar Artículo
      </v-card-title>
      <v-divider class="mb-4"></v-divider>

      <v-card-text>
        <form @submit.prevent="onSubmit">
          <v-row dense>
            <!-- Campo código -->
            <v-col cols="12" md="6">
              <v-text-field
                v-model="codigo"
                v-bind="codigoAttr"
                :error-messages="errors.codigo"
                label="Código *"
                placeholder="Código del artículo"
                outlined
                dense
                required
              />
            </v-col>

            <!-- Campo nombre -->
            <v-col cols="12" md="6">
              <v-text-field
                v-model="nombre"
                v-bind="nombreAttr"
                :error-messages="errors.nombre"
                label="Nombre *"
                placeholder="Nombre del artículo"
                outlined
                dense
                required
              />
            </v-col>

            <!-- Campo descripción -->
            <v-col cols="12">
              <v-textarea
                v-model="descripcion"
                v-bind="descripcionAttr"
                :error-messages="errors.descripcion"
                label="Descripción"
                placeholder="Descripción del artículo (opcional)"
                outlined
                rows="3"
                dense
              />
            </v-col>

            <!-- Campo precio de venta -->
            <v-col cols="12" md="6">
              <v-text-field
                v-model="precio_venta"
                v-bind="precio_ventaAttr"
                :error-messages="errors.precio_venta"
                label="Precio de Venta *"
                placeholder="0.00"
                type="number"
                step="0.01"
                min="0"
                outlined
                dense
                required
                prefix="$"
              />
            </v-col>

            <!-- Campo stock -->
            <v-col cols="12" md="6">
              <v-text-field
                v-model="stock"
                v-bind="stockAttr"
                :error-messages="errors.stock"
                label="Stock *"
                placeholder="0"
                type="number"
                min="0"
                outlined
                dense
                required
              />
            </v-col>

            <!-- Campo categoría -->
            <v-col cols="12">
              <v-select
                v-model="idcategoria"
                :items="categorias"
                item-title="nombre"
                item-value="idcategoria"
                label="Categoría"
                v-bind="idcategoriaAttr"
                :error-messages="errors.idcategoria"
                variant="outlined"
                density="comfortable"
              />
            </v-col>

            <!-- Campo condición -->
            <v-col cols="12">
              <v-switch
                v-model="condicion"
                v-bind="condicionAttr"
                label="Artículo activo"
                color="primary"
                inset
              />
            </v-col>
          </v-row>
        </form>
      </v-card-text>
      <v-divider class="mt-2"></v-divider>

      <!-- Botones -->
      <v-card-actions>
        <v-spacer />
        <v-btn
          color="grey darken-1"
          text
          @click="closeDialog"
          :disabled="loading"
        >
          Cancelar
        </v-btn>
        <v-btn
          color="primary"
          @click="onSubmit"
          :loading="loading"
          :disabled="loading"
          variant="elevated"
        >
          {{ loading ? 'Actualizando...' : 'Actualizar Artículo' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import { useCategoriasConfig } from '~/modules/almacen/composables/articulo/useCategoriasConfig'
import type { ApiResponse } from '~/modules/almacen/types/articulos/articuloes-response.type'
import type { IArticulo } from '~/modules/almacen/types/articulos/articulos.types'

const { categorias } = useCategoriasConfig()

interface Props {
  modelValue: boolean
  articulo: IArticulo | null
}

const props = defineProps<Props>()
const emit = defineEmits(['update:modelValue', 'updated'])

const loading = ref<boolean>(false)
const toast = useToast()

// Schema de validación con yup para artículos
const validateSchema = yup.object({
  codigo: yup.string().required('El código es requerido'),
  nombre: yup
    .string()
    .required('El nombre es requerido')
    .min(6, 'El nombre debe tener al menos 6 caracteres'),
  descripcion: yup.string().optional(),
  precio_venta: yup
    .number()
    .required('El precio de venta es requerido')
    .positive('El precio debe ser mayor a 0'),
  stock: yup
    .number()
    .required('El stock es requerido')
    .min(0, 'El stock no puede ser negativo'),
  condicion: yup.bool().optional(),
  idcategoria: yup.number().required('La categoría es requerida'),
})

// Configuración de vee-validate
const { defineField, errors, handleSubmit, resetForm, setValues } = useForm({
  validationSchema: validateSchema,
})

const config = useRuntimeConfig()

// Definir campos con vee-validate
const [codigo, codigoAttr] = defineField('codigo')
const [nombre, nombreAttr] = defineField('nombre')
const [descripcion, descripcionAttr] = defineField('descripcion')
const [precio_venta, precio_ventaAttr] = defineField('precio_venta')
const [stock, stockAttr] = defineField('stock')
const [condicion, condicionAttr] = defineField('condicion')
const [idcategoria, idcategoriaAttr] = defineField('idcategoria')

// Sincroniza el diálogo con el padre
const internalDialog = computed({
  get: () => props.modelValue,
  set: val => emit('update:modelValue', val),
})

// Observar cambios en el artículo prop para llenar el formulario
watch(
  () => props.articulo,
  newArticulo => {
    if (newArticulo) {
      // Usar setValues de vee-validate para poblar el formulario
      setValues({
        codigo: newArticulo.codigo,
        nombre: newArticulo.nombre,
        descripcion: newArticulo.descripcion,
        precio_venta: newArticulo.precio_venta,
        stock: newArticulo.stock,
        condicion: newArticulo.condicion,
        idcategoria: newArticulo.idcategoria,
      })
    }
  },
  { immediate: true }
)

// Función para cerrar el diálogo
const closeDialog = () => {
  internalDialog.value = false
  resetForm()
}

// Función de actualización con handleSubmit
const onSubmit = handleSubmit(async values => {
  if (!props.articulo?.idarticulo) {
    console.error('No hay ID de artículo para actualizar')
    return
  }

  loading.value = true

  try {
    // PUT para actualizar artículo
    const response = await $fetch<ApiResponse<any>>(
      `/articulo/${props.articulo.idarticulo}`,
      {
        baseURL: config.public.apiBase,
        method: 'PUT',
        body: {
          codigo: values.codigo,
          nombre: values.nombre,
          descripcion: values.descripcion,
          precio_venta: values.precio_venta,
          stock: values.stock,
          condicion: values.condicion,
          idcategoria: values.idcategoria,
        },
      }
    )

    // ✅ VALIDAR EL CUERPO DE LA RESPUESTA
    // if (!response.ok) {
    //   if (response.status === 409) {
    //     toast.error({
    //       title: 'Error',
    //       message: response.message || 'El código del artículo ya existe',
    //       position: 'topRight',
    //     })
    //     return // NO cerrar modal
    //   }

    //   if (response.status === 400) {
    //     toast.error({
    //       title: 'Datos inválidos',
    //       message: response.message,
    //       position: 'topRight',
    //     })
    //     return // NO cerrar modal
    //   }

    //   // Otros errores lógicos del backend
    //   toast.error({
    //     title: 'Error',
    //     message: response.message,
    //     position: 'topRight',
    //   })
    //   return // NO cerrar modal
    // }

    // ✅ ÉXITO: Solo si `response.ok === true`
    // toast.success({
    //   title: 'Éxito',
    //   message: response.message || 'Artículo actualizado correctamente',
    //   position: 'topRight',
    // })

    closeDialog()
    emit('updated')
  } catch (error: any) {
    console.error('Error al actualizar artículo:', error)
    toast.error({
      title: 'Error de conexión',
      message:
        error.data?.message ||
        error.message ||
        'No se pudo conectar con el servidor',
      position: 'topRight',
    })
  } finally {
    loading.value = false
  }
})

// Exponer la función onSubmit para usar en el template
defineExpose({
  onSubmit,
})
</script>
