import type {
  ICustomer,
  ICustomersResponse,
} from '../../types/ventas/customers/clientes.interface'

export const useCustomers = () => {
  const config = useRuntimeConfig()
  const customers = ref<ICustomer[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  const getCustomers = async () => {
    try {
      loading.value = true
      error.value = null

      const response = await $fetch<ICustomersResponse>(
        '/persona/listar-clientes',
        {
          baseURL: config.public.apiBase,
          method: 'GET',
        }
      )

      if (response.success) {
        customers.value = response.data
      } else {
        error.value = response.message
      }

      return response
    } catch (err: any) {
      error.value = err.message || 'Error al obtener customers'
      throw err
    } finally {
      loading.value = true
    }
  }

  onMounted(async () => {
    await getCustomers()
  })

  const refreshCustomer = async () => {
    await getCustomers()
  }

  return {
    customers,
    loading,
    error,

    refreshCustomer,
  }
}
