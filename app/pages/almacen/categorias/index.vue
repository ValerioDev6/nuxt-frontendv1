<template>
  <v-container class="pa-2" fluid>
    <!-- Header Section -->
    <v-row class="mb-6">
      <v-col>
        <div class="d-flex align-center justify-space-between">
          <div>
            <h3 class="font-weight-bold text-primary mb-2">
              Gestión de Categorias
            </h3>
            <p class="text-body-1 text-medium-emphasis">
              Administra las categorias del sistema
            </p>
          </div>
          <v-chip color="primary" variant="tonal" size="large">
            <v-icon start>mdi-account-group</v-icon>
            {{ categorias.length }} categorias
          </v-chip>
        </div>
      </v-col>
    </v-row>

    <!-- Actions Bar -->
    <v-card class="mb-6" elevation="1">
      <v-card-text class="py-4">
        <v-row align="center">
          <v-col cols="12" md="6">
            <v-btn size="large" variant="elevated" @click="dialog = true">
              <v-icon centered>mdi-plus</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="search"
              density="comfortable"
              hide-details
              placeholder="Buscar categoria..."
              prepend-inner-icon="mdi-magnify"
              variant="outlined"
              clearable
              class="ml-auto"
              style="max-width: 400px"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Data Table Card -->
    <v-card elevation="2">
      <v-data-table
        :headers="headers"
        :items="filteredCategorias"
        :items-per-page="10"
        class="elevation-0"
        item-value="idcategoria"
        show-current-page
      >
        <!-- Nombre con icono -->
        <template #item.nombre="{ item }">
          <div class="d-flex align-center">
            <div class="font-weight-medium">{{ item.nombre }}</div>
          </div>
        </template>

        <!-- Descripción -->
        <template #item.descripcion="{ item }">
          <div class="d-flex align-center">
            <v-icon class="mr-2 text-medium-emphasis">mdi-text</v-icon>
            {{ item.descripcion || 'Sin descripción' }}
          </div>
        </template>

        <!-- Estado/Condición -->
        <template #item.condicion="{ item }">
          <v-chip
            :color="item.condicion ? 'success' : 'error'"
            variant="tonal"
            size="small"
          >
            <v-icon start>{{
              item.condicion ? 'mdi-check' : 'mdi-close'
            }}</v-icon>
            {{ item.condicion ? 'Activo' : 'Inactivo' }}
          </v-chip>
        </template>

        <!-- Acciones -->
        <template #item.actions="{ item }">
          <div class="d-flex">
            <v-btn
              icon="mdi-pencil"
              size="small"
              variant="text"
              color="primary"
              class="mr-1"
              @click="editCategoria(item)"
            />
            <v-btn
              :icon="
                item.condicion
                  ? 'mdi-toggle-switch'
                  : 'mdi-toggle-switch-off-outline'
              "
              size="small"
              variant="text"
              :color="item.condicion ? 'success' : 'error'"
              class="mr-1"
              @click="toggleCategoria(item)"
            />
            <v-btn
              icon="mdi-delete"
              size="small"
              variant="text"
              color="error"
              @click="deleteCategoria(item)"
            />
          </div>
        </template>

        <!-- Estado cuando no hay datos -->
        <template #no-data>
          <div class="text-center py-12">
            <v-icon size="64" color="grey-lighten-1">mdi-folder-off</v-icon>
            <div class="text-h6 mt-4 text-medium-emphasis">
              No hay categorías disponibles
            </div>
            <div class="text-body-2 text-medium-emphasis mt-2">
              Agrega tu primera categoría haciendo clic en "Nueva Categoría"
            </div>
          </div>
        </template>
      </v-data-table>

      <!-- Diálogo para crear categoría -->
      <AddCategoriaDialog v-model="dialog" @created="handleCreated" />
      <!-- Diálogo para editar categoría -->
      <EditCategoriaDialog
        v-model="editDialog"
        :categoria="selectedCategoria"
        @updated="handleUpdated"
      />

      <!-- Diálogo para eliminar categoría -->
      <DeleteCategoriaDialog
        v-model="deleteDialog"
        :categoria="selectedCategoria"
        @deleted="handleDeleted"
      />

      <!-- SNACKBAR - Te falta esto! -->
      <v-snackbar
        v-model="snackbar.show"
        :color="snackbar.color"
        timeout="3000"
        location="top right"
      >
        {{ snackbar.text }}
        <template #actions>
          <v-btn variant="text" @click="snackbar.show = false"> Cerrar </v-btn>
        </template>
      </v-snackbar>
    </v-card>
  </v-container>
</template>

<script lang="ts" setup>
import AddCategoriaDialog from '~/modules/almacen/Components/dialog/categoria/AddCategoriaDialog.vue'
import DeleteCategoriaDialog from '~/modules/almacen/Components/dialog/categoria/DeleteCategoriaDialog.vue'
import EditCategoriaDialog from '~/modules/almacen/Components/dialog/categoria/EditCategoriaDialog.vue'
import { useCategorias } from '~/modules/almacen/composables/categoria/useCategorias'
import type { ICategoria } from '~/modules/almacen/types/categorias/categorias.types'
definePageMeta({
  middleware: 'auth',
})
interface ApiResponse {
  success: boolean
  message: string
}

// Composable
const { categorias, refreshCategories } = useCategorias()

const search = ref('')
const dialog = ref(false)
const editDialog = ref(false)
const deleteDialog = ref(false)

const selectedCategoria = ref<ICategoria>({
  idcategoria: 0,
  nombre: '',
  descripcion: '',
  condicion: true,
})

const snackbar = ref({
  show: false,
  text: '',
  color: 'success',
})

// Headers de la tabla
const headers = [
  { title: 'ID', key: 'idcategoria', sortable: true, width: '80px' },
  { title: 'Nombre', key: 'nombre', sortable: true, width: '150px' },
  { title: 'Descripción', key: 'descripcion', sortable: false, width: '200px' },
  { title: 'Estado', key: 'condicion', sortable: true, width: '120px' },
  { title: 'Acciones', key: 'actions', sortable: false, width: '120px' },
]

const editCategoria = (categoria: ICategoria) => {
  selectedCategoria.value = categoria
  editDialog.value = true
}

// Filtro de categorías
const filteredCategorias = computed(() => {
  if (!search.value) return categorias.value

  return categorias.value.filter(
    categoria =>
      categoria.nombre.toLowerCase().includes(search.value.toLowerCase()) ||
      categoria.descripcion.toLowerCase().includes(search.value.toLowerCase())
  )
})

const handleCreated = async () => {
  await refreshCategories()
  snackbar.value = {
    show: true,
    text: 'Categoría creada con éxito',
    color: 'success',
  }
}
// Nueva función para abrir el diálogo de eliminar
const deleteCategoria = (categoria: ICategoria) => {
  selectedCategoria.value = categoria
  deleteDialog.value = true
}

// Nueva función para manejar la eliminación exitosa
const handleDeleted = async () => {
  await refreshCategories()
  snackbar.value = {
    show: true,
    text: 'Categoría eliminada con éxito',
    color: 'success',
  }
}

const handleUpdated = async () => {
  await refreshCategories()
  snackbar.value = {
    show: true,
    text: 'Categoría actualizada con éxito',
    color: 'success',
  }
}

const toggleCategoria = async (categoria: ICategoria) => {
  try {
    const config = useRuntimeConfig()
    const response = await $fetch<ApiResponse>(
      `/categorias/toggle/${categoria.idcategoria}`,
      {
        baseURL: config.public.apiBase,
        method: 'PUT',
      }
    )
    if (response.success) {
      snackbar.value = {
        show: true,
        text: response.message,
        color: 'success',
      }
      await refreshCategories()
    } else {
      snackbar.value = {
        show: true,
        text: response.message || 'Error al cambiar el estado de la categoría',
        color: 'error',
      }
    }
  } catch (error) {
    snackbar.value = {
      show: true,
      text: 'Error de conexión al cambiar el estado de la categoría',
      color: 'error',
    }
  }
}
</script>
