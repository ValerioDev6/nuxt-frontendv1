import type { AxiosInstance } from 'axios'

declare module '#app' {
  interface NuxtApp {
    $csharpApi: AxiosInstance
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $csharpApi: AxiosInstance
  }
}
