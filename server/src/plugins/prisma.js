import { PrismaClient } from '@prisma/client'
import fp from 'fastify-plugin'

async function prismaPlugin(fastify) {
  const prisma = new PrismaClient()

  fastify.decorate('prisma', prisma)

  fastify.addHook('onClose', async (instance) => {
    await instance.prisma.$disconnect()
  })
}

export default fp(prismaPlugin)
