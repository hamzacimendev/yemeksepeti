import type { NextFunction, Request, Response } from 'express'
import type { ApiErrorBody, ApiErrorCode, ApiResponse, PaginatedResponse } from '../../../types'

/** Kontrollü hata — hata ara katmanı bunu tutarlı JSON gövdesine çevirir */
export class HttpError extends Error {
  constructor(
    public readonly status: 400 | 404 | 500,
    message: string,
    public readonly details?: string[],
  ) {
    super(message)
    this.name = 'HttpError'
  }
}

export const badRequest = (message: string, details?: string[]) => new HttpError(400, message, details)
export const notFound = (message: string) => new HttpError(404, message)

const codeOf: Record<400 | 404 | 500, ApiErrorCode> = {
  400: 'BAD_REQUEST',
  404: 'NOT_FOUND',
  500: 'INTERNAL_ERROR',
}

export function ok<T>(res: Response, data: T): void {
  const body: ApiResponse<T> = { success: true, data }
  res.json(body)
}

/** Diziyi sayfalayıp PaginatedResponse olarak gönderir */
export function paginated<T>(res: Response, items: T[], page: number, limit: number): void {
  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  if (page > totalPages && total > 0) {
    throw badRequest(`Geçersiz sayfa: ${page}. Toplam sayfa sayısı ${totalPages}.`)
  }
  const start = (page - 1) * limit
  const body: PaginatedResponse<T> = {
    success: true,
    data: items.slice(start, start + limit),
    meta: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
  }
  res.json(body)
}

function sendError(res: Response, status: 400 | 404 | 500, message: string, details?: string[]): void {
  const body: ApiErrorBody = { success: false, error: { status, code: codeOf[status], message, details } }
  res.status(status).json(body)
}

/** Tanımsız rotalar için 404 */
export function notFoundHandler(req: Request, res: Response): void {
  sendError(res, 404, `Uç bulunamadı: ${req.method} ${req.originalUrl}`)
}

/** Merkezi hata ara katmanı (Express 5 async hataları da buraya düşer) */
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof HttpError) {
    sendError(res, err.status, err.message, err.details)
    return
  }
  console.error('[api] Beklenmeyen hata:', err)
  sendError(res, 500, 'Sunucuda beklenmeyen bir hata oluştu.')
}
