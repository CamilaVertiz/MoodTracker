import fp from 'fastify-plugin'

async function authPlugin(fastify) {
  if (!fastify.hasRequestDecorator('user')) {
    fastify.decorateRequest('user', null)
  }

  fastify.addHook('preHandler', async (request, reply) => {
    // Only check auth for routes that need it (skip login/register/public)
    const publicPaths = ['/api/auth/login', '/api/auth/register', '/api/auth/me']
    if (publicPaths.includes(request.url)) {
      // For /api/auth/me, we still need to try to verify but don't throw
      if (request.url === '/api/auth/me') {
        try {
          const token = request.cookies.mood_token
          if (token) {
            const decoded = fastify.jwt.verify(token)
            request.user = { id: decoded.userId }
          }
        } catch {
          request.user = null
        }
      }
      return
    }

    // For all other /api routes, require auth
    if (!request.url.startsWith('/api/')) return

    try {
      const token = request.cookies.mood_token
      if (!token) {
        return reply.code(401).send({ error: 'Authentication required' })
      }
      const decoded = fastify.jwt.verify(token)
      request.user = { id: decoded.userId }
    } catch (err) {
      return reply.code(401).send({ error: 'Invalid or expired token' })
    }
  })
}

export default fp(authPlugin)
