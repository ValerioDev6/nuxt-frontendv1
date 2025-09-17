export interface ApiSuccessResponse<T> {
  ok: true
  data: T
  message: string
  message_code?: string
}

export interface ApiErrorResponse {
  ok: false
  status?: number
  message: string
  message_code?: string
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse
