import { createApp } from './app'

const port = Number(process.env.API_PORT ?? 3001)
const origins = (process.env.API_CORS_ORIGIN ?? 'http://localhost:3000,http://127.0.0.1:3000')
  .split(',')
  .map((o) => o.trim())

createApp(origins).listen(port, () => {
  console.log(`✔ Yemeksepeti Klon API çalışıyor: http://localhost:${port}/api`)
})
