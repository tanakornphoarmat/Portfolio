import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

const nnnofIndex = path.resolve(__dirname, 'public/nnnof/index.html')
const restaurantIndex = path.resolve(__dirname, 'public/restaurant/index.html')

function serveSubApp(prefix, indexPath) {
  return {
    name: `serve-${prefix}-spa`,
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next()
        const url = req.url.split('?')[0]
        const matches =
          url === `/${prefix}` ||
          url === `/${prefix}/` ||
          (url.startsWith(`/${prefix}/`) && !path.extname(url))
        if (matches) {
          try {
            const html = fs.readFileSync(indexPath, 'utf-8')
            res.setHeader('Content-Type', 'text/html')
            res.end(html)
            return
          } catch (e) {
            return next()
          }
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    serveSubApp('nnnof', nnnofIndex),
    serveSubApp('restaurant', restaurantIndex),
  ],
})
