import bcrypt from 'bcrypt'

export default async function authRoutes(fastify) {
  // POST /api/auth/register
  fastify.post('/register', async (request, reply) => {
    const { email, password } = request.body || {}

    if (!email || !password) {
      return reply.code(400).send({ error: 'Email and password are required' })
    }
    if (password.length < 6) {
      return reply.code(400).send({ error: 'Password must be at least 6 characters' })
    }
    if (!email.includes('@')) {
      return reply.code(400).send({ error: 'Invalid email address' })
    }

    const existing = await fastify.prisma.user.findUnique({ where: { email } })
    if (existing) {
      return reply.code(409).send({ error: 'Email already registered' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await fastify.prisma.user.create({
      data: { email, passwordHash },
    })

    const token = fastify.jwt.sign({ userId: user.id }, { expiresIn: '7d' })
    reply.setCookie('mood_token', token, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    })

    return { user: { id: user.id, email: user.email } }
  })

  // POST /api/auth/login
  fastify.post('/login', async (request, reply) => {
    const { email, password } = request.body || {}

    if (!email || !password) {
      return reply.code(400).send({ error: 'Email and password are required' })
    }

    const user = await fastify.prisma.user.findUnique({ where: { email } })
    if (!user) {
      return reply.code(401).send({ error: 'Invalid email or password' })
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      return reply.code(401).send({ error: 'Invalid email or password' })
    }

    const token = fastify.jwt.sign({ userId: user.id }, { expiresIn: '7d' })
    reply.setCookie('mood_token', token, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60,
    })

    return { user: { id: user.id, email: user.email } }
  })

  // POST /api/auth/logout
  fastify.post('/logout', async (request, reply) => {
    reply.clearCookie('mood_token', { path: '/' })
    return { ok: true }
  })

  // GET /api/auth/me
  fastify.get('/me', async (request, reply) => {
    if (!request.user) {
      return reply.code(401).send({ error: 'Not authenticated' })
    }

    const user = await fastify.prisma.user.findUnique({
      where: { id: request.user.id },
      select: { id: true, email: true, createdAt: true },
    })

    if (!user) {
      reply.clearCookie('mood_token', { path: '/' })
      return reply.code(401).send({ error: 'User not found' })
    }

    return { user }
  })
}
