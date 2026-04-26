import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

const predefinedEmotions = [
  { name: 'Happy', color: '#F4C95D', isCustom: false },
  { name: 'Sad', color: '#6C8EBF', isCustom: false },
  { name: 'Anxious', color: '#B589D6', isCustom: false },
  { name: 'Calm', color: '#82C09A', isCustom: false },
  { name: 'Angry', color: '#E08585', isCustom: false },
  { name: 'Excited', color: '#E89B5F', isCustom: false },
  { name: 'Tired', color: '#9AA0A6', isCustom: false },
  { name: 'Grateful', color: '#D9A9C9', isCustom: false },
  { name: 'Stressed', color: '#C28C5C', isCustom: false },
  { name: 'Neutral', color: '#C8C8C8', isCustom: false },
]

const defaultUser = {
  email: 'demo@mood.dev',
  password: 'password',
}

async function main() {
  // Seed predefined emotions
  console.log('Seeding predefined emotions...')
  await prisma.emotion.deleteMany({ where: { isCustom: false } })
  for (const emotion of predefinedEmotions) {
    await prisma.emotion.create({ data: emotion })
  }
  console.log(`Seeded ${predefinedEmotions.length} predefined emotions`)

  // Seed default demo user
  const existing = await prisma.user.findUnique({ where: { email: defaultUser.email } })
  if (!existing) {
    const passwordHash = await bcrypt.hash(defaultUser.password, 10)
    await prisma.user.create({
      data: { email: defaultUser.email, passwordHash },
    })
    console.log(`Created default user: ${defaultUser.email} / ${defaultUser.password}`)
  } else {
    console.log(`Default user already exists: ${defaultUser.email}`)
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
