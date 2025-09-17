<template>
  <v-dialog v-model="internalDialog" max-width="700px">
    <v-card class="rounded-xl">
      <v-card-title class="text-h6 font-weight-bold pb-0">
        Crear Artículo
      </v-card-title>

      <v-divider class="mb-4"></v-divider>

      <v-card-text>
        <form @submit.prevent="onSubmit">
          <!-- Grid de 2 columnas -->
          <v-row dense>
            <v-col cols="12" sm="6">
              <v-text-field
                label="Código"
                v-model="codigo"
                v-bind="codigoAttr"
                :error-messages="errors.codigo"
                required
                variant="outlined"
                density="comfortable"
              />
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="Nombre"
                v-model="nombre"
                v-bind="nombreAttr"
                :error-messages="errors.nombre"
                required
                variant="outlined"
                density="comfortable"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                label="Precio de venta"
                v-model="precio_venta"
                v-bind="precio_ventaAttr"
                :error-messages="errors.precio_venta"
                required
                type="number"
                step="0.01"
                prefix="S/."
                variant="outlined"
                density="comfortable"
              />
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="Stock"
                v-model="stock"
                v-bind="stockAttr"
                :error-messages="errors.stock"
                required
                type="number"
                variant="outlined"
                density="comfortable"
              />
            </v-col>

            <v-col cols="12">
              <v-textarea
                label="Descripción"
                v-model="descripcion"
                v-bind="descripcionAttr"
                auto-grow
                variant="outlined"
                density="comfortable"
              />
            </v-col>

            <v-col cols="12" sm="6">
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

            <v-col cols="12" sm="6" class="d-flex align-center">
              <v-switch
                label="Activo"
                v-model="condicion"
                v-bind="condicionAttr"
                color="primary"
                inset
              />
            </v-col>
          </v-row>

          <v-divider class="mt-2"></v-divider>

          <v-card-actions class="justify-end">
            <v-btn variant="outlined" @click="closeDialog">Cancelar</v-btn>
            <v-btn
              color="primary"
              variant="elevated"
              :loading="loading"
              type="submit"
            >
              Guardar
            </v-btn>
          </v-card-actions>
        </form>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { useForm } from 'vee-validate'
import { computed, ref } from 'vue'
import * as yup from 'yup'
import type { ApiResponse } from '~/modules/almacen/types/articulos/articuloes-response.type'
import type { IArticulo } from '~/modules/almacen/types/articulos/articulos.types'
import { useCategoriasConfig } from '../../../composables/articulo/useCategoriasConfig'

const { categorias } = useCategoriasConfig()

const props = defineProps({
  modelValue: { type: Boolean, required: true },
})
const emit = defineEmits(['update:modelValue', 'created'])

const loading = ref<boolean>(false)
const toast = useToast()

const validateSchema = yup.object({
  codigo: yup.string().required(),
  nombre: yup
    .string()
    .required()
    .min(6, 'El nombre debe tener al menos 6 caracteres'),
  precio_venta: yup.number().required(),
  stock: yup.number().required(),
  descripcion: yup.string().optional(),
  condicion: yup.bool().optional(),
  idcategoria: yup.number().required(),
})

const { defineField, errors, handleSubmit, resetForm } = useForm({
  validationSchema: validateSchema,
})
const config = useRuntimeConfig()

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
    // PETICIÓN CON $FETCH DE NUXT
    const response = await $fetch<ApiResponse<IArticulo>>('/articulo', {
      method: 'POST',
      body: {
        codigo: values.codigo,
        nombre: values.nombre,
        precio_venta: values.precio_venta,
        stock: values.stock,
        descripcion: values.descripcion,
        condicion: values.condicion,
        idcategoria: values.idcategoria,
      },
      baseURL: config.public.apiBase,
    })

    // ✅ VALIDAR EL CUERPO DE LA RESPUESTA (no solo el código HTTP)
    if (!response.ok) {
      if (response.status === 409) {
        toast.error({
          title: 'Error',
          message: response.message,
          position: 'topRight',
        })
        return // NO cerrar modal
      }
      if (response.status === 400) {
        toast.error({
          title: 'Datos inválidos',
          message: response.message,
          position: 'topRight',
        })
        return
      }
      // Otros errores lógicos del backend
      toast.error({
        title: 'Error',
        message: response.message,
        position: 'topRight',
      })
      return // NO cerrar modal
    }

    // ✅ ÉXITO: Solo si `response.ok === true`
    closeDialog()
    emit('created')
  } catch (error: any) {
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

// sincroniza con el padre
const internalDialog = computed({
  get: () => props.modelValue,
  set: val => emit('update:modelValue', val),
})

const closeDialog = () => {
  internalDialog.value = false
  resetForm()
}
</script>
