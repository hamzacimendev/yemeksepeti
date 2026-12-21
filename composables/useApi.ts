import type { AsyncDataOptions } from '#app'
import type { ApiErrorBody, ApiResponse } from '~/types'

type QueryValue = string | number | boolean | Array<string | number> | undefined | null
export type ApiQuery = Record<string, QueryValue>

/** SSR sırasında sunucu içi adres, tarayıcıda herkese açık adres kullanılır */
export function useApiBase(): string {
  const config = useRuntimeConfig()
  return import.meta.server && config.apiBaseServer ? config.apiBaseServer : config.public.apiBase
}

/** Boş / undefined parametreleri ayıklar, dizileri virgülle birleştirir */
export function cleanQuery(query: ApiQuery = {}): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {}
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '' || value === false) continue
    if (Array.isArray(value)) {
      if (value.length) out[key] = value.join(',')
      continue
    }
    out[key] = value
  }
  return out
}

/** Tipli $fetch sarmalayıcısı — Express API'ye istek atar */
export function apiFetch<T>(path: string, query?: ApiQuery): Promise<T> {
  return $fetch<T>(path, { baseURL: useApiBase(), query: cleanQuery(query), retry: 1, timeout: 10000 })
}

/** Hata nesnesinden kullanıcıya gösterilecek mesajı ve durum kodunu çıkarır */
export function apiErrorInfo(error: unknown): { status: number; message: string } {
  if (error && typeof error === 'object') {
    const e = error as { statusCode?: number; data?: unknown; message?: string }
    const body = e.data as Partial<ApiErrorBody> | undefined
    if (body?.error) return { status: body.error.status, message: body.error.message }
    if (e.statusCode) return { status: e.statusCode, message: e.message ?? 'İstek başarısız oldu.' }
  }
  return { status: 503, message: 'Sunucuya ulaşılamadı. API çalışıyor mu? (npm run api)' }
}

/**
 * useAsyncData + Express API. ApiResponse<T> zarfını açıp yalnızca `data` döner.
 * SSR'da sunucuda çalışır, sonuç istemciye aktarılır (çift istek atılmaz).
 */
export function useApiData<T>(
  key: MaybeRefOrGetter<string>,
  path: MaybeRefOrGetter<string>,
  query?: MaybeRefOrGetter<ApiQuery | undefined>,
  options: Pick<AsyncDataOptions<T>, 'lazy' | 'server' | 'immediate' | 'default'> = {},
) {
  return useAsyncData<T>(
    key,
    async () => {
      const res = await apiFetch<ApiResponse<T>>(toValue(path), toValue(query))
      return res.data
    },
    { ...options, watch: [() => toValue(path), () => JSON.stringify(toValue(query) ?? {})] },
  )
}
