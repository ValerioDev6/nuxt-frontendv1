<script setup lang="ts">
import { useCompras } from '~/modules/compras/composable/useCompras'
definePageMeta({
  middleware: 'auth',
})
const { compras, refreshCompras } = useCompras()

const snackbar = ref({
  show: false,
  text: '',
  color: 'success',
})

const headers = [
  { title: 'ID', key: 'idingreso', sortable: true, width: '80px' },

  {
    title: 'Documento',
    key: 'tipo_documento',
    sortable: false,
    width: '200px',
  },
  {
    title: 'Serie',
    key: 'serie_comprobante',
    sortable: true,
    width: '120px',
  },
  {
    title: 'Num Doc',
    key: 'num_comprobante',
    sortable: true,
    width: '120px',
  },
  {
    title: 'Total',
    key: 'total',
    sortable: true,
    width: '120px',
  },
  { title: 'Estado', key: 'estado', width: '50px' },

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
              Historial de Compras
            </h3>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- Actions Bar -->
    <v-card class="mb-6" elevation="1">
      <v-card-text class="py-4">
        <v-row align="center">
          <v-col cols="12" md="6">
            <NuxtLink to="/compras/nueva">
              <v-btn size="large" variant="elevated">
                <v-icon>mdi-plus</v-icon>
              </v-btn>
            </NuxtLink>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Data Table Card -->
    <v-card elevation="2">
      <v-data-table
        :headers="headers"
        :items="compras"
        :items-per-page="10"
        class="elevation-0"
        item-value="idcategoria"
        show-current-page
      >
        <!-- tipo_documento -->
        <template #item.tipo_documento="{ item }">
          <div class="d-flex align-center">
            {{ item.tipo_comprobante }}
          </div>
        </template>

        <!-- num_documento -->
        <template #item.serie_comprobante="{ item }">
          <div class="d-flex align-center">
            {{ item.serie_comprobante }}
          </div>
        </template>

        <template #item.num_comprobante="{ item }">
          <div class="d-flex align-center">
            {{ item.num_comprobante }}
          </div>
        </template>

        <!-- tipo_persona -->
        <template #item.total="{ item }">
          <div class="d-flex align-center">
            {{ item.total }}
          </div>
        </template>

        <!-- Estado/Condición -->
        <template #item.estado="{ item }">
          <div class="d-flex align-center">
            {{ item.estado }}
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
              No hay compras disponibles
            </div>
            <div class="text-body-2 text-medium-emphasis mt-2">
              Agrega tu primera compras haciendo clic en "new compra"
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
