export default async function emotionRoutes(fastify) {
  // GET /api/emotions — list predefined + user's custom emotions
  fastify.get('/', async (request) => {
    const emotions = await fastify.prisma.emotion.findMany({
      where: {
        OR: [
          { isCustom: false },
          { userId: request.user.id },
        ],
      },
      orderBy: [{ isCustom: 'asc' }, { name: 'asc' }],
      select: { id: true, name: true, color: true, isCustom: true },
    })
    return emotions
  })

  // POST /api/emotions — create custom emotion
  fastify.post('/', async (request, reply) => {
    const { name, color } = request.body || {}

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return reply.code(400).send({ error: 'Emotion name is required' })
    }

    const trimmedName = name.trim()

    // Check for duplicates (user-level + predefined)
    const existing = await fastify.prisma.emotion.findFirst({
      where: {
        name: trimmedName,
        OR: [
          { userId: request.user.id },
          { isCustom: false },
        ],
      },
    })

    if (existing) {
      return reply.code(409).send({ error: 'Emotion already exists' })
    }

    const emotion = await fastify.prisma.emotion.create({
      data: {
        name: trimmedName,
        color: color || null,
        isCustom: true,
        userId: request.user.id,
      },
    })

    return emotion
  })
}
