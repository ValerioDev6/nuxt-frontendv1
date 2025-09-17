<template>
  <v-layout class="rounded rounded-md border">
    <v-app-bar color="primary" title="Sistema Venta App">
      <template #prepend>
        <v-app-bar-nav-icon variant="text" @click.stop="drawer = !drawer" />
      </template>
      <template #append>
        <v-menu>
          <template #activator="{ props }">
            <v-avatar
              color="blue"
              size="50"
              v-bind="props"
              style="cursor: pointer"
            >
              <span>VQ</span>
            </v-avatar>
          </template>
          <v-list>
            <v-list-item
              v-for="(item, index) in userMenuItems"
              :key="index"
              :value="index"
              @click="handleUserMenu(item.action)"
            >
              <v-list-item-title>{{ item.title }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </template>
    </v-app-bar>

    <v-navigation-drawer
      v-model="drawer"
      class="bg-primary"
      expand-on-hover
      rail
    >
      <v-list density="compact" nav>
        <!-- Dashboard -->
        <v-list-item
          prepend-icon="mdi-view-dashboard"
          title="Dashboard"
          to="/"
          exact
          router
          value="dashboard"
        />

        <!-- Almacén -->
        <v-list-group value="almacen">
          <template #activator="{ props }">
            <v-list-item
              v-bind="props"
              prepend-icon="mdi-warehouse"
              title="Almacén"
            />
          </template>
          <v-list-item
            prepend-icon="mdi-package-variant"
            title="Artículos"
            to="/almacen/articulos"
            router
            value="articulos"
          />
          <v-list-item
            prepend-icon="mdi-tag-multiple"
            title="Categorías"
            to="/almacen/categorias"
            router
            value="categorias"
          />
        </v-list-group>

        <!-- Compras -->
        <v-list-group value="compras">
          <template #activator="{ props }">
            <v-list-item
              v-bind="props"
              prepend-icon="mdi-cart-arrow-down"
              title="Compras"
            />
          </template>
          <v-list-item
            prepend-icon="mdi-cart-plus"
            title="Nueva Compra"
            to="/compras/nueva"
            router
            value="nueva-compra"
          />
          <v-list-item
            prepend-icon="mdi-format-list-bulleted"
            title="Historial"
            to="/compras"
            router
            value="historial-compras"
          />
        </v-list-group>

        <!-- Ventas -->
        <v-list-group value="ventas">
          <template #activator="{ props }">
            <v-list-item
              v-bind="props"
              prepend-icon="mdi-cash-register"
              title="Ventas"
            />
          </template>
          <v-list-item
            prepend-icon="mdi-cart-plus"
            title="Nueva Venta"
            to="/ventas/nueva"
            router
            value="nueva-venta"
          />
          <v-list-item
            prepend-icon="mdi-format-list-bulleted"
            title="Historial"
            to="/ventas"
            router
            value="historial-ventas"
          />
        </v-list-group>

        <!-- Clientes -->
        <v-list-item
          prepend-icon="mdi-account-group"
          title="Clientes"
          to="/clientes"
          router
          value="clientes"
        />

        <!-- Proveedores -->
        <v-list-item
          prepend-icon="mdi-truck-delivery"
          title="Proveedores"
          to="/proveedores"
          router
          value="proveedores"
        />

        <!-- Reportes -->
        <v-list-item
          prepend-icon="mdi-chart-line"
          title="Reportes"
          to="/reportes"
          router
          value="reportes"
        />

        <!-- Configuraciones -->
        <v-list-group value="configuraciones">
          <template #activator="{ props }">
            <v-list-item
              v-bind="props"
              prepend-icon="mdi-cog"
              title="Configuraciones"
            />
          </template>
          <v-list-item
            prepend-icon="mdi-account-multiple"
            title="Usuarios"
            to="/configuraciones/usuarios"
            router
            value="usuarios"
          />
          <v-list-item
            prepend-icon="mdi-cog-outline"
            title="Sistema"
            to="/configuraciones/sistema"
            router
            value="sistema"
          />
        </v-list-group>
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <v-container fluid>
        <slot />
      </v-container>
    </v-main>
  </v-layout>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const drawer = ref(false)

const userMenuItems = [
  { title: 'Perfil', action: 'profile' },
  { title: 'Configuración', action: 'settings' },
  { title: 'Cerrar Sesión', action: 'logout' },
]

const handleUserMenu = (action: string) => {
  switch (action) {
    case 'profile':
      // Navegar a perfil o abrir modal
      navigateTo('/perfil')
      break
    case 'settings':
      // Navegar a configuración
      navigateTo('/configuracion')
      break
    case 'logout':
      // Lógica de logout
      console.log('Cerrando sesión...')
      // Aquí irías a login o limpiarías la sesión
      break
  }
}
</script>

<style scoped lang="css">
.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease-in-out;
}

.page-enter-from {
  opacity: 0;
  transform: translateX(20px);
  filter: blur(4px);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-20px);
  filter: blur(4px);
}

/* 🔄 Transiciones entre LAYOUTS */
.layout-enter-active,
.layout-leave-active {
  transition: all 0.4s ease-in-out;
}

.layout-enter-from,
.layout-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
