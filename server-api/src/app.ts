import cors from 'cors'
import express from 'express'
import { errorHandler, notFoundHandler, ok } from './lib/http'
import { catalogRouter } from './routes/catalog'
import { productsRouter } from './routes/products'
import { restaurantsRouter } from './routes/restaurants'
import { searchRouter } from './routes/search'

export function createApp(corsOrigin: string | string[] = '*') {
  const app = express()

  app.disable('x-powered-by')
  app.use(cors({ origin: corsOrigin, methods: ['GET', 'OPTIONS'] }))
  app.use(express.json())

  // Basit istek günlüğü
  app.use((req, res, next) => {
    const started = Date.now()
    res.on('finish', () => {
      if (process.env.NODE_ENV !== 'test') {
        console.log(`[api] ${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - started} ms)`)
      }
    })
    next()
  })

  app.get('/api/health', (_req, res) => ok(res, { status: 'ok', time: new Date().toISOString() }))
  app.use('/api/restaurants', restaurantsRouter)
  app.use('/api/products', productsRouter)
  app.use('/api/search', searchRouter)
  app.use('/api', catalogRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)
  return app
}
