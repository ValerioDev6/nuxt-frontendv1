# Nuxt 4 + Vuetify Frontend

Este proyecto es una aplicación frontend creada con **Nuxt 4** y **Vuetify** para una interfaz de usuario moderna y responsive.

## 🚀 Configuración del Proyecto

### Prerrequisitos

- Node.js (versión 18 o superior)
- pnpm

### Instalación

1. **Inicializar el proyecto Nuxt**

```bash
npx nuxi@latest init frontend
cd frontend
```

2. **Instalar dependencias base**

```bash
pnpm install
```

3. **Instalar Vuetify**

```bash
pnpm install vuetify
```

4. **Agregar el módulo de Vuetify para Nuxt**

```bash
npx nuxi@latest module add vuetify-nuxt-module
```

5. **Instalar dependencias de desarrollo para Sass**

```bash
pnpm install -D sass sass-embedded
```

### Configuración

#### 1. Configurar `nuxt.config.ts`

```typescript
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['vuetify-nuxt-module'],
  vuetify: {
    moduleOptions: {
      /* module specific options */
    },
    vuetifyOptions: {
      /* vuetify options */
      theme: {
        defaultTheme: 'dark',
      },
    },
  },
})
```

#### 2. Crear layout por defecto

Crear el archivo `/layouts/default.vue`:

```vue
<template>
  <v-app>
    <v-main>
      <slot />
    </v-main>
  </v-app>
</template>

<script setup>
// Layout por defecto con Vuetify
</script>
```

## 🎨 Características

- **Nuxt 4**: Framework Vue.js de última generación
- **Vuetify**: Biblioteca de componentes Material Design
- **Tema Oscuro**: Configurado por defecto
- **Sass**: Soporte completo para preprocesador CSS
- **TypeScript**: Configuración lista para usar

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
pnpm dev

# Build para producción
pnpm build

# Vista previa de producción
pnpm preview

# Generar sitio estático
pnpm generate
```

## 📁 Estructura del Proyecto

```
frontend/
├── layouts/
│   └── default.vue
├── pages/
├── components/
├── assets/
├── public/
├── nuxt.config.ts
└── package.json
```

## 🚀 Empezar a Desarrollar

1. Ejecuta el servidor de desarrollo:

```bash
pnpm dev
```

2. Abre tu navegador en `http://localhost:3000`

3. ¡Comienza a crear tu aplicación con Nuxt 4 y Vuetify!

## 📚 Recursos

- [Documentación de Nuxt 4](https://nuxt.com/)
- [Documentación de Vuetify](https://vuetifyjs.com/)
- [Vuetify Nuxt Module](https://github.com/userquin/vuetify-nuxt-module)

---

¡Tu proyecto Nuxt 4 con Vuetify está listo para usar! 🎉
