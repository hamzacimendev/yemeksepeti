import type { Request } from 'express'
import { badRequest } from './http'

/**
 * Sorgu parametresi okuyucuları. Hatalı değerlerde 400 fırlatırlar;
 * böylece her uç aynı doğrulama mesajlarını üretir.
 */

function raw(req: Request, key: string): string | undefined {
  const value: unknown = req.query[key]
  if (value === undefined || value === '') return undefined
  if (Array.isArray(value)) return value.map(String).join(',')
  return String(value)
}

export function qString(req: Request, key: string, maxLength = 100): string | undefined {
  const value = raw(req, key)?.trim()
  if (value === undefined || value === '') return undefined
  if (value.length > maxLength) throw badRequest(`'${key}' en fazla ${maxLength} karakter olabilir.`)
  return value
}

/** Virgülle ayrılmış liste: ?cuisine=burger,pizza veya ?cuisine=burger&cuisine=pizza */
export function qList(req: Request, key: string): string[] {
  const value = raw(req, key)
  if (!value) return []
  return value
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean)
}

export function qNumber(req: Request, key: string, opts: { min?: number; max?: number; integer?: boolean } = {}): number | undefined {
  const value = raw(req, key)
  if (value === undefined) return undefined
  const n = Number(value)
  if (!Number.isFinite(n)) throw badRequest(`'${key}' sayısal bir değer olmalıdır.`)
  if (opts.integer && !Number.isInteger(n)) throw badRequest(`'${key}' tam sayı olmalıdır.`)
  if (opts.min !== undefined && n < opts.min) throw badRequest(`'${key}' en az ${opts.min} olmalıdır.`)
  if (opts.max !== undefined && n > opts.max) throw badRequest(`'${key}' en fazla ${opts.max} olabilir.`)
  return n
}

export function qBool(req: Request, key: string): boolean | undefined {
  const value = raw(req, key)
  if (value === undefined) return undefined
  if (value === 'true' || value === '1') return true
  if (value === 'false' || value === '0') return false
  throw badRequest(`'${key}' true ya da false olmalıdır.`)
}

export function qEnum<T extends string>(req: Request, key: string, allowed: readonly T[]): T | undefined {
  const value = raw(req, key)
  if (value === undefined) return undefined
  if (!(allowed as readonly string[]).includes(value)) {
    throw badRequest(`'${key}' geçersiz. İzin verilen değerler: ${allowed.join(', ')}.`)
  }
  return value as T
}

/** Sayfalama parametreleri (varsayılan sayfa 1, limit 12, en fazla 50) */
export function qPagination(req: Request, defaultLimit = 12): { page: number; limit: number } {
  return {
    page: qNumber(req, 'page', { min: 1, integer: true }) ?? 1,
    limit: qNumber(req, 'limit', { min: 1, max: 50, integer: true }) ?? defaultLimit,
  }
}

/** Türkçe karakterleri sadeleştirip küçük harfe çevirir (arama eşleştirmesi için) */
export function normalize(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}
