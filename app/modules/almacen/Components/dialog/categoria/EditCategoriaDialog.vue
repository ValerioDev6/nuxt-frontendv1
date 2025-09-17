<template>
  <v-dialog v-model="internalDialog" max-width="500px" persistent>
    <v-card>
      <v-card-title class="text-h6 font-weight-bold bg-primary text-white pa-4">
        <v-icon class="mr-2">mdi-pencil</v-icon>
        Editar Categoría
      </v-card-title>
      <v-card-text class="pa-4">
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="form.nombre"
              label="Nombre"
              variant="outlined"
              :rules="nameRules"
              density="comfortable"
              required
            />
          </v-col>
          <v-col cols="12">
            <v-textarea
              v-model="form.descripcion"
              label="Descripción"
              variant="outlined"
              rows="3"
            />
          </v-col>
          <v-col cols="12">
            <v-switch
              v-model="form.condicion"
              label="Activo"
              color="success"
              hide-details
            />
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="closeDialog">Cancelar</v-btn>
        <v-btn
          color="primary"
          variant="elevated"
          :loading="loading"
          @click="update"
        >
          <v-icon start size="small">mdi-content-save</v-icon>
          Actualizar
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
import type { ICategoria } from '~/modules/almacen/types/categorias/categorias.types'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
  categoria: {
    type: Object as PropType<ICategoria>,
    required: true,
  },
})
const emit = defineEmits(['update:modelValue', 'updated'])

const nameRules = [
  (v: string) => !!v || 'El nombre es requerido',
  (v: string) => v.length >= 3 || 'El nombre debe tener al menos 3 caracteres',
]

const loading = ref(false)
const form = ref({
  nombre: '',
  descripcion: '',
  condicion: true,
})

// Sincroniza el diálogo con el padre
const internalDialog = computed({
  get: () => props.modelValue,
  set: val => emit('update:modelValue', val),
})

// Observar cambios en la categoría prop para llenar el formulario
watch(
  () => props.categoria,
  newCategoria => {
    if (newCategoria) {
      form.value = {
        nombre: newCategoria.nombre || '',
        descripcion: newCategoria.descripcion || '',
        condicion: newCategoria.condicion ?? true,
      }
    }
  },
  { immediate: true }
)

const closeDialog = () => {
  internalDialog.value = false
  // Resetear formulario al cerrar
  form.value = {
    nombre: '',
    descripcion: '',
    condicion: true,
  }
}

const update = async () => {
  if (!props.categoria?.idcategoria) {
    console.error('No hay ID de categoría para actualizar')
    return
  }

  try {
    loading.value = true
    const config = useRuntimeConfig()

    // PUT para actualizar
    const response = await $fetch(
      `/Categorias/${props.categoria.idcategoria}`,
      {
        baseURL: config.public.apiBase,
        method: 'PUT',
        body: form.value,
      }
    )

    emit('updated')
    closeDialog()
  } catch (error) {
    console.error('Error al actualizar categoría:', error)
    // Aquí podrías emitir un evento de error si quieres manejarlo en el padre
  } finally {
    loading.value = false
  }
}
</script>
