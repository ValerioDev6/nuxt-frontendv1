<template>
  <v-dialog v-model="internalDialog" max-width="400px" persistent>
    <v-card>
      <v-card-title class="text-h6"> Eliminar Categoría </v-card-title>

      <v-card-text>
        <p class="text-body-1">
          ¿Estás seguro de eliminar la categoría
          <strong>"{{ categoria?.nombre }}"</strong>?
        </p>
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>

        <v-btn variant="text" :disabled="loading" @click="closeDialog">
          Cancelar
        </v-btn>

        <v-btn
          color="error"
          variant="elevated"
          :loading="loading"
          @click="onDelete"
        >
          Eliminar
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

const emit = defineEmits(['update:modelValue', 'deleted'])

const loading = ref(false)

// Sincroniza el diálogo con el padre
const internalDialog = computed({
  get: () => props.modelValue,
  set: val => emit('update:modelValue', val),
})

const closeDialog = () => {
  internalDialog.value = false
}

const onDelete = async () => {
  if (!props.categoria?.idcategoria) {
    console.error('No hay ID de categoría para eliminar')
    return
  }

  try {
    loading.value = true
    const config = useRuntimeConfig()

    // DELETE request
    const response = await $fetch(
      `/Categorias/${props.categoria.idcategoria}`,
      {
        baseURL: config.public.apiBase,
        method: 'DELETE',
      }
    )

    // Si llegó aquí, fue exitoso
    console.log('Categoría eliminada:', response)
    emit('deleted')
    closeDialog()
  } catch (error) {
    console.error('Error al eliminar categoría:', error)
    // Aquí podrías mostrar un snackbar de error si quieres
  } finally {
    loading.value = false
  }
}
</script>
