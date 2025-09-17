import axios from 'axios'

// app/plugins/axios.ts

export default defineNuxtPlugin(() => {
  const $CSHARP_API = axios.create({
    baseURL: useRuntimeConfig().public.apiBase,
  })

  // ✅ Interceptor de respuesta
  $CSHARP_API.interceptors.response.use(
    response => {
      console.log(`[✅ RESPONSE] ${response.config.url}`, response.data)
      return response
    },
    error => {
      console.error(
        `[❌ ERROR] ${error.config?.url}`,
        error.response?.data || error.message
      )
      return Promise.reject(error)
    }
  )

  // 👉 Proveer para usar en toda la app
  return {
    provide: {
      csharpApi: $CSHARP_API,
    },
  }
})
