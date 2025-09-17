<!-- eslint-disable vue/valid-v-slot -->
<template>
  <v-container class="pa-2" fluid>
    <!-- Header Section -->
    <v-row class="mb-6">
      <v-col>
        <div class="d-flex align-center justify-space-between">
          <div>
            <h3 class="font-weight-bold text-primary mb-2">
              Gestión de Articulos
            </h3>
            <p class="text-body-1 text-medium-emphasis">
              Administra los articulos del sistema
            </p>
          </div>
          <v-chip color="primary" variant="tonal" size="large">
            <v-icon start>mdi-account-group</v-icon>
            {{ articulos.length }} articulos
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
              placeholder="Buscar articulos..."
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
        :items="filteredArticulos"
        :items-per-page="10"
        class="elevation-0"
        item-value="id"
        show-current-page
      >
        <!-- Codigo -->

        <template #item.codigo="{ item }">
          <div class="d-flex align-center">
            <div class="font-weight-medium">{{ item.codigo }}</div>
          </div>
        </template>

        <!-- Nombre  -->
        <template #item.nombre="{ item }">
          <div class="d-flex align-center">
            <div class="font-weight-medium">{{ item.nombre }}</div>
          </div>
        </template>
        <!-- Stock  -->
        <template #item.stock="{ item }">
          <div class="d-flex align-center">
            <div class="font-weight-medium">{{ item.stock }}</div>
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

        <!-- Acciones mejoradas -->
        <template #item.actions="{ item }">
          <v-btn
            icon="mdi-pencil"
            size="small"
            variant="text"
            color="primary"
            class="mr-1"
            @click="editArticulo(item)"
          />
          <v-btn icon="mdi-delete" size="small" variant="text" color="error" />
        </template>

        <!-- Estado cuando no hay datos -->
        <template #no-data>
          <div class="text-center py-12">
            <v-icon size="64" color="grey-lighten-1">mdi-account-off</v-icon>
            <div class="text-h6 mt-4 text-medium-emphasis">
              No hay articulos disponibles
            </div>
            <div class="text-body-2 text-medium-emphasis mt-2">
              Agrega tu primer usuario haciendo clic en "Nuevo articulo"
            </div>
          </div>
        </template>
      </v-data-table>

      <AddArticuloDialog v-model="dialog" @created="handleCreated" />

      <EditArticuloDialog
        v-model="editDialog"
        :articulo="selectedArticulo!"
        @updated="handleUpdated"
      />
    </v-card>

    <!-- Snackbar para notificaciones -->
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
  </v-container>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import AddArticuloDialog from '~/modules/almacen/Components/dialog/articulo/AddArticuloDialog.vue'
import EditArticuloDialog from '~/modules/almacen/Components/dialog/articulo/EditArticuloDialog.vue'
import { useArticulos } from '~/modules/almacen/composables/articulo/useArticulos'
import type { IArticulo } from '~/modules/almacen/types/articulos/articulos.types'

definePageMeta({
  middleware: 'auth',
})

const { articulos, refreshArticulos } = useArticulos()

// Headers de la tabla
const headers = [
  { title: 'ID', key: 'idarticulo', width: '80px' },
  { title: 'Codigo', key: 'codigo' },
  { title: 'Nombre', key: 'nombre' },
  { title: 'Stock', key: 'stock' },
  { title: 'Estado', key: 'condicion' },
  { title: 'Acciones', key: 'actions', sortable: false, width: '120px' },
]

const search = ref('')
const dialog = ref(false)
const editDialog = ref(false)
const deleteDialog = ref(false)

const selectedArticulo = ref<IArticulo | null>(null)

// Snackbar para notificaciones
const snackbar = ref({
  show: false,
  text: '',
  color: 'success',
})

// Computed para filtrar
const filteredArticulos = computed(() => {
  if (!search.value) return articulos.value

  return articulos.value.filter(
    articulo =>
      articulo.nombre.toLowerCase().includes(search.value.toLowerCase()) ||
      articulo.descripcion.toLowerCase().includes(search.value.toLowerCase())
  )
})

const editArticulo = (articulo: IArticulo) => {
  selectedArticulo.value = articulo
  editDialog.value = true
}

const deleteArticulo = (articulo: IArticulo) => {
  selectedArticulo.value = articulo
  deleteDialog.value = true
}

const handleCreated = async () => {
  await refreshArticulos()
  snackbar.value = {
    show: true,
    text: 'Artículo creado con éxito',
    color: 'success',
  }
}

const handleUpdated = async () => {
  await refreshArticulos()
  snackbar.value = {
    show: true,
    text: 'Artículo actualizado con éxito',
    color: 'success',
  }
}

const handleDeleted = async () => {
  await refreshArticulos()
  snackbar.value = {
    show: true,
    text: 'Artículo eliminado con éxito',
    color: 'error',
  }
}
</script>
