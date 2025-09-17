<script setup lang="ts">
import { useProveedores } from '~/modules/almacen/composables/compras/useProveedores'
definePageMeta({
  middleware: 'auth',
})
const { proveedores, refreshProveedores } = useProveedores()

const snackbar = ref({
  show: false,
  text: '',
  color: 'success',
})

const headers = [
  { title: 'ID', key: 'idpersona', sortable: true, width: '80px' },
  { title: 'Tipo', key: 'tipo_persona', sortable: true, width: '150px' },
  {
    title: 'Documento',
    key: 'tipo_documento',
    sortable: false,
    width: '200px',
  },
  {
    title: 'Numero Doc ',
    key: 'num_documento',
    sortable: true,
    width: '120px',
  },
  { title: 'Email', key: 'email', sortable: true, width: '120px' },
  { title: 'Acciones', key: 'actions', sortable: false, width: '120px' },
]
</script>

<template>
  <v-container class="pa-2" fluid>
    <v-row
      ><v-col>
        <div class="d-dlex align-center justify-space-between">
          <div class="div">
            <h3 class="font-weight-bold text-primary mb-2">
              Gestionde Proveedores
            </h3>
          </div>
          <v-chip color="primary" variant="tonal" size="large">
            <v-icon start>mdi-account-group</v-icon>
            {{ proveedores.length }} Clientes
          </v-chip>
        </div>
      </v-col>
    </v-row>

    <!-- Data Table Card -->
    <v-card elevation="2">
      <v-data-table
        :headers="headers"
        :items="proveedores"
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

        <!-- tipo_persona -->
        <template #item.tipo_persona="{ item }">
          <div class="d-flex align-center">
            {{ item.tipo_persona }}
          </div>
        </template>

        <!-- tipo_documento -->
        <template #item.tipo_documento="{ item }">
          <div class="d-flex align-center">
            {{ item.tipo_documento }}
          </div>
        </template>

        <!-- num_documento -->
        <template #item.num_documento="{ item }">
          <div class="d-flex align-center">
            {{ item.num_documento }}
          </div>
        </template>

        <!-- tipo_persona -->
        <template #item.email="{ item }">
          <div class="d-flex align-center">
            {{ item.email }}
          </div>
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
            />
            <!-- <v-btn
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
            /> -->
            <v-btn
              icon="mdi-delete"
              size="small"
              variant="text"
              color="error"
            />
          </div>
        </template>

        <!-- Estado cuando no hay datos -->
        <template #no-data>
          <div class="text-center py-12">
            <v-icon size="64" color="grey-lighten-1">mdi-folder-off</v-icon>
            <div class="text-h6 mt-4 text-medium-emphasis">
              No hay clientes disponibles
            </div>
            <div class="text-body-2 text-medium-emphasis mt-2">
              Agrega tu primer cliente haciendo clic en "New Customer"
            </div>
          </div>
        </template>
      </v-data-table>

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

<style scoped></style>
