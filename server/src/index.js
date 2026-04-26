import 'dotenv/config'
import Fastify from 'fastify'
import cookie from '@fastify/cookie'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import { PrismaClient } from '@prisma/client'
import authRoutes from './routes/auth.js'
import emotionRoutes from './routes/emotions.js'
import entryRoutes from './routes/entries.js'
import authPlugin from './plugins/auth.js'
import prismaPlugin from './plugins/prisma.js'

const app = Fastify({ logger: true })

await app.register(cookie)
await app.register(cors, {
  origin: true,
  credentials: true,
})
await app.register(jwt, {
  secret: process.env.JWT_SECRET || 'change-me',
  cookie: {
    cookieName: 'mood_token',
    signed: false,
  },
})
await app.register(prismaPlugin)
await app.register(authPlugin)

await app.register(authRoutes, { prefix: '/api/auth' })
await app.register(emotionRoutes, { prefix: '/api/emotions' })
await app.register(entryRoutes, { prefix: '/api/entries' })

const port = parseInt(process.env.PORT || '4000', 10)
try {
  await app.listen({ port, host: '0.0.0.0' })
  console.log(`Server listening on port ${port}`)
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
