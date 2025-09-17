<template>
  <v-dialog v-model="internalDialog" max-width="500px" persistent>
    <v-card>
      <v-card-title class="text-h6 font-weight-bold bg-primary text-white pa-4">
        <v-icon class="mr-2">mdi-folder-plus</v-icon>
        Nueva Categoría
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
          @click="onSubmit"
        >
          <v-icon start size="small">mdi-content-save</v-icon>
          Crear
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
})

const nameRules = [
  (v: string) => !!v || 'El nombre es requerido',
  (v: string) => v.length >= 3 || 'El nombre debe tener al menos 3 caracteres',
]

const emit = defineEmits(['update:modelValue', 'created'])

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

const closeDialog = () => {
  internalDialog.value = false
  form.value = {
    nombre: '',
    descripcion: '',
    condicion: true,
  }
}

const onSubmit = async () => {
  try {
    loading.value = true

    const config = useRuntimeConfig()

    // POST directo
    const response = await $fetch('/Categorias', {
      baseURL: config.public.apiBase,
      method: 'POST',
      body: form.value,
    })

    // Si llegó aquí, fue exitoso
    console.log('Categoría creada:', response)
    emit('created')
    closeDialog()

    // Mostrar mensaje de éxito (opcional)
    // alert('Categoría creada exitosamente!')
  } catch (error) {
    console.error('Error al crear categoría:', error)
  } finally {
    loading.value = false
  }
}
</script>
