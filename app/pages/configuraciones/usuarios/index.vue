<script setup lang="ts">
import { useUsuario } from '~/modules/almacen/composables/configuration/useUsuarios'
definePageMeta({
  middleware: 'auth',
})
const { users, refreshUsuarios } = useUsuario()

const snackbar = ref({
  show: false,
  text: '',
  color: 'success',
})

const headers = [
  { title: 'ID', key: 'idusuario', sortable: true, width: '80px' },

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
  {
    title: 'Correo',
    key: 'email',
    sortable: true,
    width: '120px',
  },
  { title: 'Estado', key: 'condicion', width: '50px' },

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
              Gestion de Usuarios
            </h3>
          </div>
          <v-chip color="primary" variant="tonal" size="large">
            <v-icon start>mdi-account-group</v-icon>
            {{ users.length }} Users
          </v-chip>
        </div>
      </v-col>
    </v-row>

    <!-- Data Table Card -->
    <v-card elevation="2">
      <v-data-table
        :headers="headers"
        :items="users"
        :items-per-page="10"
        class="elevation-0"
        item-value="idcategoria"
        show-current-page
      >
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
