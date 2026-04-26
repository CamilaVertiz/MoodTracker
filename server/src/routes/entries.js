export default async function entryRoutes(fastify) {
  // GET /api/entries?from=&to= — list entries in date range
  fastify.get('/', async (request, reply) => {
    const { from, to } = request.query || {}

    if (!from || !to) {
      return reply.code(400).send({ error: 'from and to query parameters are required' })
    }

    const entries = await fastify.prisma.entry.findMany({
      where: {
        userId: request.user.id,
        occurredAt: {
          gte: new Date(from),
          lte: new Date(`${to}T23:59:59.999Z`),
        },
      },
      include: {
        emotion: { select: { id: true, name: true, color: true } },
      },
      orderBy: { occurredAt: 'asc' },
    })

    return entries.map((e) => ({
      id: e.id,
      emotion: e.emotion,
      note: e.note,
      occurredAt: e.occurredAt.toISOString(),
      createdAt: e.createdAt.toISOString(),
    }))
  })

  // POST /api/entries — create entry
  fastify.post('/', async (request, reply) => {
    const { emotionId, note, occurredAt } = request.body || {}

    if (!emotionId) {
      return reply.code(400).send({ error: 'emotionId is required' })
    }

    // Verify the emotion belongs to this user or is predefined
    const emotion = await fastify.prisma.emotion.findFirst({
      where: {
        id: parseInt(emotionId, 10),
        OR: [
          { isCustom: false },
          { userId: request.user.id },
        ],
      },
    })

    if (!emotion) {
      return reply.code(400).send({ error: 'Invalid emotion' })
    }

    const entry = await fastify.prisma.entry.create({
      data: {
        userId: request.user.id,
        emotionId: emotion.id,
        note: note || null,
        occurredAt: occurredAt ? new Date(occurredAt) : new Date(),
      },
      include: {
        emotion: { select: { id: true, name: true, color: true } },
      },
    })

    return {
      id: entry.id,
      emotion: entry.emotion,
      note: entry.note,
      occurredAt: entry.occurredAt.toISOString(),
      createdAt: entry.createdAt.toISOString(),
    }
  })

  // PATCH /api/entries/:id — update entry
  fastify.patch('/:id', async (request, reply) => {
    const entryId = parseInt(request.params.id, 10)
    const { emotionId, note, occurredAt } = request.body || {}

    // Verify ownership
    const existing = await fastify.prisma.entry.findFirst({
      where: { id: entryId, userId: request.user.id },
    })

    if (!existing) {
      return reply.code(404).send({ error: 'Entry not found' })
    }

    const updateData = {}
    if (emotionId !== undefined) {
      const emotion = await fastify.prisma.emotion.findFirst({
        where: {
          id: parseInt(emotionId, 10),
          OR: [{ isCustom: false }, { userId: request.user.id }],
        },
      })
      if (!emotion) return reply.code(400).send({ error: 'Invalid emotion' })
      updateData.emotionId = emotion.id
    }
    if (note !== undefined) updateData.note = note
    if (occurredAt !== undefined) updateData.occurredAt = new Date(occurredAt)

    const entry = await fastify.prisma.entry.update({
      where: { id: entryId },
      data: updateData,
      include: {
        emotion: { select: { id: true, name: true, color: true } },
      },
    })

    return {
      id: entry.id,
      emotion: entry.emotion,
      note: entry.note,
      occurredAt: entry.occurredAt.toISOString(),
      createdAt: entry.createdAt.toISOString(),
    }
  })

  // DELETE /api/entries/:id — delete entry
  fastify.delete('/:id', async (request, reply) => {
    const entryId = parseInt(request.params.id, 10)

    const existing = await fastify.prisma.entry.findFirst({
      where: { id: entryId, userId: request.user.id },
    })

    if (!existing) {
      return reply.code(404).send({ error: 'Entry not found' })
    }

    await fastify.prisma.entry.delete({ where: { id: entryId } })
    return reply.code(204).send()
  })
}
