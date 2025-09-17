<template>
  <v-container fluid>
    <!-- Header -->
    <v-row>
      <v-col cols="12">
        <v-card class="mb-6">
          <v-card-title class="text-h6">
            <v-icon class="me-2" color="primary">mdi-cart-plus</v-icon>
            Nueva Venta
          </v-card-title>
          <v-card-subtitle>
            Complete el formulario para registrar una nueva Venta
          </v-card-subtitle>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <!-- Formulario Principal -->
      <v-col cols="12" md="8">
        <!-- Datos del Comprobante -->
        <v-card class="mb-4">
          <v-card-title class="bg-primary text-white">
            <v-icon class="me-2">mdi-file-document</v-icon>
            Datos del Comprobante
          </v-card-title>
          <v-card-text class="pa-6">
            <v-row>
              <!-- Cliente (usando idpersona) -->
              <v-col cols="12" md="6">
                <v-select
                  v-model="compra.idcliente"
                  :items="customers"
                  item-title="nombre"
                  item-value="idpersona"
                  label="Cliente *"
                  prepend-inner-icon="mdi-account"
                  variant="outlined"
                  :rules="[rules.required]"
                  clearable
                />
              </v-col>

              <!-- Tipo de Comprobante -->
              <v-col cols="12" md="6">
                <v-select
                  v-model="compra.tipo_comprobante"
                  :items="tiposComprobante"
                  item-title="title"
                  item-value="value"
                  label="Tipo de Comprobante *"
                  prepend-inner-icon="mdi-receipt"
                  variant="outlined"
                  :rules="[rules.required]"
                  clearable
                />
              </v-col>

              <!-- Serie y Número -->
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="compra.serie_comprobante"
                  label="Serie del Comprobante *"
                  prepend-inner-icon="mdi-numeric"
                  variant="outlined"
                  :rules="[rules.required]"
                  placeholder="Ej: B001"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="compra.num_comprobante"
                  label="Número de Comprobante *"
                  prepend-inner-icon="mdi-pound"
                  variant="outlined"
                  :rules="[rules.required]"
                  placeholder="Ej: 00000001"
                />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <!-- Agregar Artículos -->
        <v-card class="mb-4">
          <v-card-title class="bg-success text-white">
            <v-icon class="me-2">mdi-plus-box</v-icon>
            Agregar Artículos
          </v-card-title>
          <v-card-text class="pa-6">
            <v-row>
              <!-- Selector de Artículo (usando idarticulo) -->
              <v-col cols="12" md="5">
                <v-select
                  v-model="articulo.idarticulo"
                  :items="articulos"
                  item-title="nombre"
                  item-value="idarticulo"
                  label="Seleccionar Artículo *"
                  prepend-inner-icon="mdi-package-variant"
                  variant="outlined"
                  @update:model-value="onArticuloChange"
                  :rules="[rules.required]"
                  clearable
                >
                  <!-- Template para mostrar stock y precio -->
                  <template v-slot:item="{ props, item }">
                    <v-list-item
                      v-bind="props"
                      :title="item.raw.nombre"
                      :subtitle="`Stock: ${
                        item.raw.stock
                      } | Precio: S/ ${item.raw.precio_venta.toFixed(2)}`"
                    />
                  </template>
                </v-select>
              </v-col>

              <!-- Cantidad -->
              <v-col cols="12" md="2">
                <v-text-field
                  v-model.number="articulo.cantidad"
                  label="Cantidad *"
                  type="number"
                  :min="1"
                  :max="articuloSeleccionado?.stock || 1"
                  prepend-inner-icon="mdi-counter"
                  variant="outlined"
                  :rules="[
                    rules.required,
                    rules.positive,
                    () =>
                      articulo.cantidad <= (articuloSeleccionado?.stock || 0) ||
                      'Cantidad excede stock',
                  ]"
                />
              </v-col>

              <!-- Precio (solo lectura) -->
              <v-col cols="12" md="3">
                <v-text-field
                  v-model.number="articulo.precio"
                  label="Precio S/ *"
                  type="number"
                  step="0.01"
                  prepend-inner-icon="mdi-currency-usd"
                  variant="outlined"
                  readonly
                  :rules="[rules.required, rules.positive]"
                />
              </v-col>

              <!-- Botón Agregar -->
              <v-col cols="12" md="2" class="d-flex align-center">
                <v-btn
                  @click="agregarArticulo"
                  color="success"
                  size="large"
                  block
                  prepend-icon="mdi-plus"
                  :disabled="
                    !articulo.idarticulo ||
                    articulo.cantidad <= 0 ||
                    !articulo.precio
                  "
                >
                  Agregar
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <!-- Tabla de Detalles (CORREGIDA) -->
        <v-card v-if="compra.detalles.length > 0">
          <v-card-title class="bg-purple text-white">
            <v-icon class="me-2">mdi-format-list-bulleted</v-icon>
            Detalles de la Compra
          </v-card-title>

          <!-- Tabla con datos extendidos (incluye nombre del artículo) -->
          <v-data-table
            :headers="headers"
            :items="
              compra.detalles.map(detalle => ({
                ...detalle,
                nombre:
                  articulos.find(a => a.idarticulo === detalle.idarticulo)
                    ?.nombre || 'Desconocido',
                subtotal: detalle.cantidada * detalle.precio,
              }))
            "
            :items-per-page="-1"
            class="elevation-0"
            no-data-text="No hay artículos agregados"
          >
            <template #item.nombre="{ item }">
              <div class="text-body-2 font-weight-medium">
                {{ item.nombre }}
              </div>
            </template>

            <template #item.cantidad="{ item }">
              <v-chip color="primary" variant="tonal" size="small">
                {{ item.cantidada }}
                <!-- Usa cantidada (con "d") -->
              </v-chip>
            </template>

            <template #item.precio="{ item }">
              <span class="font-weight-medium">
                S/ {{ item.precio.toFixed(2) }}
              </span>
            </template>

            <template #item.subtotal="{ item }">
              <span class="text-success font-weight-bold">
                S/ {{ item.subtotal.toFixed(2) }}
              </span>
            </template>

            <template #item.actions="{ index }">
              <v-btn
                @click="eliminarDetalle(index)"
                color="error"
                variant="text"
                size="small"
                icon="mdi-delete"
              />
            </template>
          </v-data-table>
        </v-card>
      </v-col>

      <!-- Panel Lateral (Resumen) -->
      <v-col cols="12" md="4">
        <v-card class="mb-4">
          <v-card-title class="bg-info text-white mb-2">
            <v-icon class="me-2">mdi-calculator</v-icon>
            Resumen
          </v-card-title>
          <v-card-text>
            <v-row class="mb-2">
              <v-col cols="6">
                <v-icon class="me-2" color="primary"
                  >mdi-package-variant</v-icon
                >
                Artículos:
              </v-col>
              <v-col cols="6" class="text-end">
                <v-chip color="primary" size="small">
                  {{ compra.detalles.length }}
                </v-chip>
              </v-col>
            </v-row>
            <v-row class="mb-2">
              <v-col cols="6">
                <v-icon class="me-2" color="success">mdi-counter</v-icon>
                Cantidad total:
              </v-col>
              <v-col cols="6" class="text-end">
                <v-chip color="success" size="small">
                  {{ cantidadTotal }}
                </v-chip>
              </v-col>
            </v-row>
            <v-divider class="my-4" />
            <v-row>
              <v-col cols="6">
                <span class="text-h6 font-weight-bold">Total:</span>
              </v-col>
              <v-col cols="6" class="text-end">
                <span class="text-h5 text-primary font-weight-bold">
                  S/ {{ calcularTotal.toFixed(2) }}
                </span>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <!-- Botones de Acción -->
        <v-card>
          <v-card-text class="pa-4">
            <v-btn
              @click="guardarCompra"
              color="primary"
              size="large"
              block
              class="mb-3"
              prepend-icon="mdi-content-save"
              :loading="loading"
            >
              Guardar Compra
            </v-btn>
            <v-btn
              @click="cancelar"
              color="grey"
              size="large"
              block
              prepend-icon="mdi-close"
              variant="outlined"
            >
              Cancelar
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Snackbar -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="4000"
      location="bottom right"
    >
      {{ snackbar.text }}
      <template #actions>
        <v-btn color="white" variant="text" @click="snackbar.show = false">
          Cerrar
        </v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup lang="ts">
import { useArticulos } from '~/modules/almacen/composables/articulo/useArticulos'
import { useCustomers } from '~/modules/almacen/composables/ventas/useClients'
import type { IArticulo } from '~/modules/almacen/types/articulos/articulos.types'
definePageMeta({
  middleware: 'auth',
})
// Interfaces (según tu backend)
interface ICompraDetalle {
  idarticulo: number
  cantidada: number // Note: "cantidada" con "d" extra (como en tu JSON de ejemplo)
  precio: number
}

interface ICompraRequest {
  idcliente: number
  tipo_comprobante: string
  serie_comprobante: string
  num_comprobante: string
  detalles: ICompraDetalle[]
}

// Composables
const { articulos } = useArticulos() // Array de IArticulo[]
const { customers } = useCustomers() // Array de ICustomer[]

// Estados reactivos (ajustados a tus interfaces)
const compra = ref<ICompraRequest>({
  idcliente: 0,
  tipo_comprobante: '',
  serie_comprobante: '',
  num_comprobante: '',
  detalles: [],
})

const articulo = ref({
  idarticulo: 0,
  cantidad: 1, // Para el formulario (local)
  precio: 0, // Para el formulario (local)
})

const articuloSeleccionado = ref<IArticulo | null>(null)
const snackbar = ref({
  show: false,
  text: '',
  color: 'success' as 'success' | 'error' | 'warning' | 'info',
})
const loading = ref(false)

// Tipos de comprobante (ajustados a tu backend)
const tiposComprobante = [
  { value: 'Factura', title: 'Factura' },
  { value: 'Boleta', title: 'Boleta' },
  { value: 'Recibo', title: 'Recibo' },
  { value: 'Nota de Pedido', title: 'Nota de Pedido' },
]

// Headers para la tabla (visualización)
const headers = [
  { title: 'Artículo', key: 'nombre', sortable: false },
  { title: 'Cantidad', key: 'cantidad', align: 'center', sortable: false },
  { title: 'Precio', key: 'precio', align: 'end', sortable: false },
  { title: 'Subtotal', key: 'subtotal', align: 'end', sortable: false },
  { title: 'Acciones', key: 'actions', align: 'center', sortable: false },
]

// Reglas de validación
const rules = {
  required: (value: any) => !!value || 'Este campo es requerido',
  positive: (value: number) => value > 0 || 'Debe ser mayor a 0',
}

// Computed
const cantidadTotal = computed(() => {
  return compra.value.detalles.reduce(
    (total, detalle) => total + detalle.cantidada, // Usa "cantidada" del backend
    0
  )
})

const calcularTotal = computed(() => {
  return compra.value.detalles.reduce(
    (total, detalle) => total + detalle.cantidada * detalle.precio,
    0
  )
})

// Métodos
const showSnackbar = (
  text: string,
  color: 'success' | 'error' | 'warning' | 'info' = 'success'
) => {
  snackbar.value = { show: true, text, color }
}

const onArticuloChange = (idarticulo: number) => {
  articuloSeleccionado.value =
    articulos.value.find(a => a.idarticulo === idarticulo) || null
  if (articuloSeleccionado.value) {
    articulo.value.precio = articuloSeleccionado.value.precio_venta
    articulo.value.cantidad = 1
  }
}

const agregarArticulo = () => {
  // Validaciones
  if (!articulo.value.idarticulo) {
    showSnackbar('Debe seleccionar un artículo', 'error')
    return
  }
  if (articulo.value.cantidad <= 0) {
    showSnackbar('La cantidad debe ser mayor a 0', 'error')
    return
  }
  if (!articuloSeleccionado.value) {
    showSnackbar('Artículo no encontrado', 'error')
    return
  }

  // Verificar stock
  if (articulo.value.cantidad > articuloSeleccionado.value.stock) {
    showSnackbar(
      `Stock insuficiente (máx: ${articuloSeleccionado.value.stock})`,
      'error'
    )
    return
  }

  // Verificar si ya existe el artículo
  const existe = compra.value.detalles.find(
    d => d.idarticulo === articulo.value.idarticulo
  )
  if (existe) {
    showSnackbar('El artículo ya está agregado', 'warning')
    return
  }

  // Agregar detalle (usando "cantidada" como en tu backend)
  compra.value.detalles.push({
    idarticulo: articulo.value.idarticulo,
    cantidada: articulo.value.cantidad, // Campo exacto del backend
    precio: articulo.value.precio,
  })

  // Limpiar formulario
  articulo.value = {
    idarticulo: 0,
    cantidad: 1,
    precio: 0,
  }
  showSnackbar('Artículo agregado correctamente', 'success')
}

const eliminarDetalle = (index: number) => {
  compra.value.detalles.splice(index, 1)
  showSnackbar('Artículo eliminado', 'info')
}

const guardarCompra = async () => {
  // Validaciones
  if (!compra.value.idcliente) {
    showSnackbar('Debe seleccionar un cliente', 'error')
    return
  }
  if (!compra.value.tipo_comprobante) {
    showSnackbar('Debe seleccionar un tipo de comprobante', 'error')
    return
  }
  if (!compra.value.serie_comprobante.trim()) {
    showSnackbar('Debe ingresar la serie del comprobante', 'error')
    return
  }
  if (!compra.value.num_comprobante.trim()) {
    showSnackbar('Debe ingresar el número del comprobante', 'error')
    return
  }
  if (compra.value.detalles.length === 0) {
    showSnackbar('Debe agregar al menos un artículo', 'error')
    return
  }

  loading.value = true

  try {
    // // 🔥 USANDO FormData
    // const formData = new FormData()

    // // Datos principales
    // formData.append('idcliente', compra.value.idcliente.toString())
    // formData.append('tipo_comprobante', compra.value.tipo_comprobante)
    // formData.append('serie_comprobante', compra.value.serie_comprobante)
    // formData.append('num_comprobante', compra.value.num_comprobante)

    // // Detalles como JSON string
    // formData.append('detalles', JSON.stringify(compra.value.detalles))
    // Llamada real a tu API (ajusta la URL según tu config)
    const response = await $fetch('/venta', {
      method: 'POST',
      body: compra.value,
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })

    showSnackbar('¡Compra guardada exitosamente!', 'success')
    console.log('Respuesta del backend:', response)

    // Limpiar formulario
    compra.value = {
      idcliente: 0,
      tipo_comprobante: '',
      serie_comprobante: '',
      num_comprobante: '',
      detalles: [],
    }

    // Redirigir
    setTimeout(() => navigateTo('/ventas'), 2000)
  } catch (error: any) {
    console.error('Error al guardar:', error)
    showSnackbar(error.data?.message || 'Error al guardar la compra', 'error')
  } finally {
    loading.value = false
  }
}

const cancelar = () => {
  navigateTo('/compras')
}

// SEO
useHead({
  title: 'Nueva Compra - Sistema de Ventas',
  meta: [{ name: 'description', content: 'Crear nueva compra en el sistema' }],
})
</script>

<style scoped>
.v-card-title {
  font-weight: 600 !important;
}

.v-data-table {
  border-radius: 0 0 4px 4px !important;
}
</style>
