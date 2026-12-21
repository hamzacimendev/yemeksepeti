import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createApp } from '~/server-api/src/app'
import type { ApiErrorBody, ApiResponse, PaginatedResponse, Product, Restaurant, RestaurantMenu } from '~/types'

let server: Server
let base = ''

beforeAll(async () => {
  server = createApp('*').listen(0)
  await new Promise<void>((resolve) => server.once('listening', () => resolve()))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`
})

afterAll(() => {
  server.close()
})

async function get<T>(path: string): Promise<{ status: number; body: T }> {
  const res = await fetch(base + path)
  return { status: res.status, body: (await res.json()) as T }
}

describe('Express katalog API', () => {
  it('GET /restaurants sayfalı yanıt döner', async () => {
    const { status, body } = await get<PaginatedResponse<Restaurant>>('/restaurants?limit=5&page=2')
    expect(status).toBe(200)
    expect(body.data).toHaveLength(5)
    expect(body.meta.page).toBe(2)
    expect(body.meta.hasPrev).toBe(true)
    expect(body.data.every((r) => r.kind === 'restaurant')).toBe(true)
  })

  it('GET /restaurants mutfak filtresi ve puan sıralaması uygular', async () => {
    const { body } = await get<PaginatedResponse<Restaurant>>('/restaurants?cuisine=burger,pizza&sort=rating&limit=50')
    expect(body.data.length).toBeGreaterThan(0)
    expect(body.data.every((r) => r.cuisineSlugs.some((c) => c === 'burger' || c === 'pizza'))).toBe(true)
    const ratings = body.data.map((r) => r.rating)
    expect(ratings).toEqual([...ratings].sort((a, b) => b - a))
  })

  it('GET /products fiyat aralığı ve artan fiyat sıralaması', async () => {
    const { body } = await get<PaginatedResponse<Product>>('/products?minPrice=100&maxPrice=300&sort=price_asc&limit=50')
    expect(body.data.every((p) => p.price >= 100 && p.price <= 300)).toBe(true)
    const prices = body.data.map((p) => p.price)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })

  it('GET /restaurants/:slug/menu bölümlere ayrılmış ürünler döner', async () => {
    const { status, body } = await get<ApiResponse<RestaurantMenu>>('/restaurants/pizzamia-sisli/menu')
    expect(status).toBe(200)
    expect(body.data.sections.length).toBeGreaterThan(0)
    expect(body.data.sections.every((s) => s.products.length > 0)).toBe(true)
  })

  it('geçersiz parametrede 400 ve tutarlı hata gövdesi döner', async () => {
    const { status, body } = await get<ApiErrorBody>('/restaurants?sort=yanlis')
    expect(status).toBe(400)
    expect(body.success).toBe(false)
    expect(body.error.code).toBe('BAD_REQUEST')
  })

  it('olmayan kayıt ve uçta 404 döner', async () => {
    expect((await get<ApiErrorBody>('/restaurants/olmayan-restoran')).status).toBe(404)
    expect((await get<ApiErrorBody>('/olmayan-uc')).body.error.code).toBe('NOT_FOUND')
  })

  it('arama Türkçe karakterden bağımsız eşleşir', async () => {
    const a = await get<ApiResponse<{ restaurants: Restaurant[] }>>('/search?q=doner')
    const b = await get<ApiResponse<{ restaurants: Restaurant[] }>>(`/search?q=${encodeURIComponent('döner')}`)
    expect(a.body.data.restaurants.length).toBeGreaterThan(0)
    expect(a.body.data.restaurants.length).toBe(b.body.data.restaurants.length)
  })
})
